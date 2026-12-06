import {
	CONFIG_FILE,
	TallyError,
	computePlan,
	loadWorkspace,
	parseCommit,
	parseCommitOverride,
	withReleased,
} from "@tallyrelease/core";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import {
	basename,
	dirname,
	isAbsolute,
	relative,
	resolve,
	sep,
} from "node:path";

import { repoRef } from "./app/effects.js";
import { detectCi } from "./ci/provider.js";
import { cliCodes } from "./codes.js";
import { CONFIG_FILES, loadConfig } from "./config/load.js";
import {
	jitiImport,
	localPluginsDenied,
	resolvePlugins,
} from "./config/plugins.js";
import { defaultForge, forgeToken } from "./forge/github.js";
import { gitBlob, gitTreeFs, nodeFs } from "./fs-ctx.js";
import { git as runGit } from "./git/exec.js";
import { gitReader } from "./git/reader.js";
import { gitWriter, identityFromEnv } from "./git/writer.js";
import { painter } from "./output/paint.js";

import type { Env } from "./ci/env.js";
import type { CiProvider } from "./ci/provider.js";
import type { ImportPlugin } from "./config/plugins.js";
import type { Forge, RepoRef } from "./forge/forge.js";
import type { RepoGit } from "./git/reader.js";
import type { GitWriter } from "./git/writer.js";
import type { Writer } from "./output/writer.js";
import type {
	BuildChannel,
	Plan,
	PlanOptions,
	RawCommit,
	ReadonlyFs,
	Warning,
	Workspace,
} from "@tallyrelease/core";

/** Injected environment of a cli run; `bin.ts` wires the real one. */
export interface Deps {
	env: Env;
	cwd: string;
	stdout: Writer;
	stderr: Writer;
	/** Defaults to the `git` executable at the repo root. */
	git?: RepoGit;
	/** Defaults to `node:fs` at the repo root. */
	fs?: ReadonlyFs;
	/** Files at a commit; defaults to the git object store at the repo root. */
	fsAt?: (ref: string) => ReadonlyFs;
	/** Defaults to GitHub when a token is available; used only with a token. */
	forge?: Forge;
	/** Defaults to the `git` executable at the repo root. */
	gitWriter?: GitWriter;
	/** Writes a file relative to the repo root; defaults to `node:fs`. */
	writeFile?: (path: string, content: string) => void;
	/** Writes a file at `path` as given, such as `--out`; defaults to `node:fs`. */
	writeOutFile?: (path: string, content: string) => void;
	/** Appends to a file at `path` as given, such as `$GITHUB_OUTPUT`; defaults to `node:fs`. */
	appendFile?: (path: string, content: string) => void;
	/** Defaults to the system clock. */
	clock?: () => Date;
	/** Imports plugin modules from the repo root; defaults to jiti. */
	importPlugin?: ImportPlugin;
}

export interface GlobalOptions {
	cwd?: string;
	/** Defaults to the first existing of `CONFIG_FILES`. */
	config?: string;
	token?: string;
	verbose?: boolean;
	/** Git remote to push to and read the repository from; defaults to `origin`. */
	remote?: string;
	/** `--allow-local-plugins`: privileged commands may load local plugins. */
	allowLocalPlugins?: boolean;
	/** `--channel`: channel of build prereleases. */
	channel?: BuildChannel;
	/** Set by commands that hold write tokens (`pr`, `release`, `run`, `version`). */
	privileged?: boolean;
}

/** The selected build channel; `explicit` when chosen by flag or env. */
export interface ChannelSelection {
	channel: BuildChannel;
	explicit: boolean;
}

/** Resolved dependencies shared by all commands. */
export interface Session {
	readonly cwd: string;
	readonly root: string;
	readonly env: Env;
	readonly stdout: Writer;
	readonly fs: ReadonlyFs;
	readonly git: RepoGit;
	readonly ci: CiProvider;
	/** Undefined without a token. */
	readonly forge: Forge | undefined;
	/** `--token`, else `GITHUB_TOKEN`. */
	readonly token: string | undefined;
	/** `--remote`, else `origin`. */
	readonly remote: string;
	/**
	 * `--channel`, else `TALLYRELEASE_CHANNEL`, else `nightly` on a schedule
	 * event, else `build`; `E_CHANNEL_SELECT` for an invalid env value.
	 */
	readonly channel: () => ChannelSelection;
	readonly gitWriter: GitWriter;
	readonly writeFile: (path: string, content: string) => void;
	readonly writeOutFile: (path: string, content: string) => void;
	readonly clock: () => Date;
	/** Web URL of the repository for changelog links, null when unknown. */
	readonly repoUrl: () => Promise<string | null>;
	readonly workspace: () => Promise<Workspace>;
	/** Content of `path` at commit `ref`, undefined when absent. */
	readonly readAt: (ref: string, path: string) => string | undefined;
	/**
	 * Runs `use` with the workspace and files at commit `ref`, or of the
	 * working tree when `ref` is null; the config is always read from the
	 * working tree. The working tree's workspace loads once per session.
	 */
	readonly workspaceAt: <T>(
		ref: string | null,
		use: (workspace: Workspace, fs: ReadonlyFs) => Promise<T>,
	) => Promise<T>;
	/**
	 * `computePlan` with the workspace and files of `workspaceAt(ref)`;
	 * `fill.released` fills `released` (`withReleased`).
	 */
	readonly planAt: (
		ref: string | null,
		opts: Omit<PlanOptions, "fs">,
		fill?: { released: boolean },
	) => Promise<Plan>;
	readonly warn: (warnings: readonly Warning[]) => void;
}

/** See `Session.channel`. */
const selectChannel = (
	flag: BuildChannel | undefined,
	env: Env,
	ci: Pick<CiProvider, "event">,
): ChannelSelection => {
	const fromEnv = env["TALLYRELEASE_CHANNEL"];
	if (flag !== undefined) {
		return { channel: flag, explicit: true };
	}

	if (fromEnv !== undefined && fromEnv !== "") {
		if (fromEnv !== "build" && fromEnv !== "nightly") {
			throw cliCodes.error(
				"E_CHANNEL_SELECT",
				`TALLYRELEASE_CHANNEL "${fromEnv}" must be build or nightly`,
				{ channel: fromEnv },
			);
		}

		return { channel: fromEnv, explicit: true };
	}

	return {
		channel: ci.event?.kind === "schedule" ? "nightly" : "build",
		explicit: false,
	};
};

/**
 * Https web URL of a git remote without credentials or `.git`, null when not
 * recognised. URL remotes keep the hostname (no port), scp-style `user@host:path`
 * maps to `https://host/path`.
 */
export const webUrl = (remote: string): string | null => {
	const scp = /^[^@/]+@([^:/]+):(.+)$/.exec(remote);
	let host: string;
	let path: string;
	if (scp) {
		host = scp[1] ?? "";
		path = scp[2] ?? "";
	} else {
		let url: URL;
		try {
			url = new URL(remote);
		} catch {
			return null;
		}

		if (!["https:", "http:", "ssh:", "git:"].includes(url.protocol)) {
			return null;
		}

		host = url.hostname;
		path = url.pathname;
	}

	path = path.replace(/^\/+|\/+$/g, "").replace(/\.git$/, "");

	return host && path ? `https://${host}/${path}` : null;
};

export const createSession = (deps: Deps, opts: GlobalOptions): Session => {
	const root = resolve(deps.cwd, opts.cwd ?? ".");
	const debug = opts.verbose
		? (message: string) => deps.stderr.write(`debug: ${message}\n`)
		: undefined;
	const fs = deps.fs ?? nodeFs(root);
	const ci = detectCi(deps.env, deps.appendFile);
	const token = opts.token ?? forgeToken(deps.env);
	const remote = opts.remote ?? "origin";
	const configPath =
		opts.config === undefined
			? (CONFIG_FILES.find((path) => fs.exists(path)) ?? CONFIG_FILE)
			: relative(root, resolve(root, opts.config)).split(sep).join("/");
	// Injected git or fs means there is no repository on disk to query.
	const onDisk = deps.git === undefined && deps.fs === undefined;

	/** Absolute path of a repo-relative `path`; `E_PATH_OUTSIDE_ROOT` outside. */
	const inRoot = (path: string): string => {
		const file = resolve(root, path);
		const rel = relative(root, file);
		if (
			rel === "" ||
			rel === ".." ||
			rel.startsWith(`..${sep}`) ||
			isAbsolute(rel)
		) {
			throw cliCodes.error(
				"E_PATH_OUTSIDE_ROOT",
				`"${path}" is outside the repository root`,
				{ path },
			);
		}

		return file;
	};

	const assertRepoRoot = async () => {
		if (!existsSync(root)) {
			throw cliCodes.error(
				"E_CWD_MISSING",
				`directory "${root}" does not exist`,
				{
					cwd: root,
				},
			);
		}

		const result = await runGit(
			root,
			["rev-parse", "--show-toplevel", "--show-prefix"],
			{ debug, env: deps.env },
		);
		if (result.code !== 0) {
			throw cliCodes.error("E_NOT_A_REPO", `not a git repository: ${root}`, {
				cwd: root,
			});
		}

		const [toplevel = "", prefix = ""] = result.stdout.split("\n");
		if (prefix !== "") {
			throw cliCodes.error(
				"E_NOT_REPO_ROOT",
				`"${root}" is below the repository root "${toplevel}"; run from the root or pass --cwd`,
				{ cwd: root, toplevel },
			);
		}
	};

	// The CI repository, else the remote url, else the directory name.
	const repoName = async () => {
		const fromEnv = ci.repository?.split("/")[1];
		if (fromEnv) {
			return fromEnv;
		}

		if (onDisk) {
			const url = await runGit(root, ["remote", "get-url", remote], {
				debug,
				env: deps.env,
			});
			const name =
				url.code === 0
					? /([^/:]+?)(?:\.git)?\/*$/.exec(url.stdout.trim())?.[1]
					: undefined;
			if (name) {
				return name;
			}
		}

		return basename(root);
	};

	// The CI repository URL, else the remote url as https.
	const repoUrl = async () => {
		if (ci.repoUrl !== undefined) {
			return ci.repoUrl;
		}

		if (!onDisk) {
			return null;
		}

		const url = await runGit(root, ["remote", "get-url", remote], {
			debug,
			env: deps.env,
		});

		return url.code === 0 ? webUrl(url.stdout.trim()) : null;
	};

	const repoGit = deps.git ?? gitReader(root, debug, { env: deps.env, remote });
	const forge = token
		? (deps.forge ?? defaultForge(deps.env, token))
		: undefined;

	const warn = (warnings: readonly Warning[]) => {
		const paint = painter(deps.stderr);
		for (const w of warnings) {
			deps.stderr.write(
				`${paint("yellow", `warning[${w.code}]`)}: ${w.plugin ? `${w.plugin}: ` : ""}${w.message}\n`,
			);
		}
	};

	// Override messages from PR bodies, one request per PR and session.
	const bodies = new Map<number, Promise<string[] | undefined>>();
	let warnedBody = false;
	// Undefined when the repository is unknown (`E_NO_FORGE`): no overrides.
	let overrideRepo: Promise<RepoRef | undefined> | undefined;
	const withOverrides = async (
		reader: Forge,
		commits: readonly RawCommit[],
	): Promise<readonly RawCommit[]> => {
		overrideRepo ??= repoRef({ ci, repoUrl, remote }).catch(
			(error: unknown) => {
				if (error instanceof TallyError && error.code === "E_NO_FORGE") {
					return undefined;
				}

				throw error;
			},
		);
		const repo = await overrideRepo;
		if (repo === undefined) {
			return commits;
		}

		const result: RawCommit[] = [];
		for (const c of commits) {
			const { pr } = parseCommit(c.message);
			if (pr === undefined) {
				result.push(c);
				continue;
			}

			let overrides = bodies.get(pr);
			if (overrides === undefined) {
				overrides = reader.prBody(repo, pr).then(
					(body) =>
						body === undefined ? undefined : parseCommitOverride(body),
					(error: unknown) => {
						if (error instanceof TallyError || opts.privileged) {
							throw error;
						}

						if (!warnedBody) {
							warnedBody = true;
							warn([
								cliCodes.warning(
									"W_FORGE_ERROR",
									`cannot read PR #${String(pr)} for commit overrides: ${error instanceof Error ? error.message : String(error)}`,
								),
							]);
						}

						return undefined;
					},
				);
				bodies.set(pr, overrides);
			}

			// eslint-disable-next-line no-await-in-loop -- one PR request at a time
			const found = await overrides;
			result.push(found === undefined ? c : { ...c, overrides: found });
		}

		return result;
	};

	const git: RepoGit = forge
		? {
				...repoGit,
				log: async (from, to) =>
					await withOverrides(forge, await repoGit.log(from, to)),
			}
		: repoGit;
	const importPlugin = deps.importPlugin ?? jitiImport(root);
	const localDenied = opts.privileged
		? localPluginsDenied(ci.onPrHead, deps.env, opts.allowLocalPlugins === true)
		: undefined;
	const blobAt = gitBlob(root, deps.env);

	const loadAt = async (
		ref: string | null,
	): Promise<{ workspace: Workspace; files: ReadonlyFs }> => {
		if (onDisk) {
			await assertRepoRoot();
		}

		const { config, plugins } = await resolvePlugins(
			loadConfig(fs, configPath),
			{ importPlugin, localDenied },
		);
		const files =
			ref === null ? fs : (deps.fsAt?.(ref) ?? gitTreeFs(root, ref, deps.env));
		const workspace = await loadWorkspace({
			config,
			configFile: configPath,
			plugins,
			fs: files,
			repo: { name: await repoName() },
			...(debug && { debug }),
		});

		return { workspace, files };
	};

	// The working tree loads once per session; workspaces at a ref load fresh.
	let atHead: Promise<{ workspace: Workspace; files: ReadonlyFs }> | undefined;
	const workspaceAt = async <T>(
		ref: string | null,
		use: (workspace: Workspace, files: ReadonlyFs) => Promise<T>,
	): Promise<T> => {
		const { workspace, files } = await (ref === null
			? (atHead ??= loadAt(null))
			: loadAt(ref));

		return await use(workspace, files);
	};

	return {
		cwd: deps.cwd,
		root,
		env: deps.env,
		stdout: deps.stdout,
		fs,
		git,
		ci,
		forge,
		token,
		remote,
		channel: () => selectChannel(opts.channel, deps.env, ci),
		gitWriter:
			deps.gitWriter ??
			gitWriter(root, debug, {
				identity: identityFromEnv(deps.env),
				env: deps.env,
				remote,
			}),
		writeFile:
			deps.writeFile ??
			((path, content) => {
				const file = inRoot(path);
				mkdirSync(dirname(file), { recursive: true });
				writeFileSync(file, content);
			}),
		writeOutFile:
			deps.writeOutFile ??
			((path, content) => {
				writeFileSync(path, content);
			}),
		clock: deps.clock ?? (() => new Date()),
		repoUrl,
		workspace: async () =>
			await workspaceAt(null, (workspace) => Promise.resolve(workspace)),
		readAt: (ref, path) =>
			deps.fsAt ? deps.fsAt(ref).read(path) : blobAt(ref, path),
		workspaceAt,
		planAt: async (ref, opts, fill) =>
			await workspaceAt(ref, async (workspace, files) => {
				const plan = await computePlan(workspace, git, {
					...opts,
					fs: files,
					...(debug && { debug }),
				});

				return fill?.released
					? await withReleased(workspace, plan, { git })
					: plan;
			}),
		warn,
	};
};

/** The CI branch, else the checked-out branch, else `HEAD`. */
export const branchName = async (
	session: Pick<Session, "git" | "ci">,
): Promise<string> =>
	session.ci.branch ?? (await session.git.branch()) ?? "HEAD";
