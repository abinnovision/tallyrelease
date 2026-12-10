import { defaultUnitId, definePlugin } from "@tallyrelease/core";
import { parse as parseYaml } from "yaml";

import { edgeBetween } from "../_kit/edges.js";
import { NO_OPTIONS } from "../_kit/options.js";
import {
	dirOf,
	escapeGlob,
	joinRoot,
	resolvePath,
	rootOf,
} from "../_kit/paths.js";

import type {
	Ctx,
	EdgeDraft,
	Plan,
	UnitDraft,
	VersionFile,
} from "@tallyrelease/core";

const PACKAGE = "Package.swift";
const XCODEGEN = "project.{yml,yaml}";
const PBXPROJ = "*.xcodeproj/project.pbxproj";

/** Directories of build output and dependency checkouts. */
const SKIPPED = new Set([
	"build",
	"DerivedData",
	"Pods",
	"Carthage",
	"SourcePackages",
	"checkouts",
]);

// Groups: prefix, optional quote, literal version. Values like `$(X)` never match.
const XCODEGEN_LINE =
	/^([ \t]*MARKETING_VERSION:[ \t]*)(["']?)([\d.]+)\2(?=[ \t]*(?:#|$))/gm;
const SETTING_LINE =
	/(^[ \t]*MARKETING_VERSION[ \t]*=[ \t]*)(["']?)([\d.]+)\2(?=[ \t]*(?:;|$|\/\/))/gm;
const PLIST_KEY =
	/(<key>CFBundleShortVersionString<\/key>\s*<string>)()([\d.]+)(?=<\/string>)/g;

/** App store versions: one to three integers. */
const STORE_VERSION = /^\d+(\.\d+){0,2}$/;

interface Manifest {
	path: string;
	re: RegExp;
}

const visible = (path: string): boolean =>
	path
		.split("/")
		.slice(0, -1)
		.every((s) => !s.startsWith(".") && !SKIPPED.has(s));

/** Visible files matching `pattern` inside unit `root`. */
const find = (ctx: Ctx, root: string, pattern: string): string[] =>
	ctx.fs.glob([joinRoot(escapeGlob(root), pattern)]).filter(visible);

const compare = (a: string, b: string): number => {
	const [x, y] = [a, b].map((v) => v.split(".").map(Number)) as [
		number[],
		number[],
	];
	for (let i = 0; i < Math.max(x.length, y.length); i++) {
		const diff = (x[i] ?? 0) - (y[i] ?? 0);
		if (diff !== 0) {
			return diff;
		}
	}

	return 0;
};

const highest = (versions: string[]): string | undefined =>
	versions.sort(compare).at(-1);

const versionFile = ({ path, re }: Manifest): Required<VersionFile> => ({
	path,
	read: (content) => highest([...content.matchAll(re)].map((m) => m[3] ?? "")),
	write: (content, next) =>
		content.replace(
			re,
			(_, prefix: string, quote: string) => `${prefix}${quote}${next}${quote}`,
		),
});

/** Files of an app unit that can hold the marketing version, outside nested units. */
const candidates = (ctx: Ctx, root: string): Manifest[] => {
	const nested = [...appRoots(ctx), ...packageRoots(ctx)]
		.filter((r) => r !== root && (root === "." || r.startsWith(`${root}/`)))
		.map((r) => `${r}/`);
	const own = (path: string) => !nested.some((r) => path.startsWith(r));

	return [
		...find(ctx, root, XCODEGEN).map((path) => ({ path, re: XCODEGEN_LINE })),
		...find(ctx, root, PBXPROJ).map((path) => ({ path, re: SETTING_LINE })),
		...find(ctx, root, "**/*.xcconfig").map((path) => ({
			path,
			re: SETTING_LINE,
		})),
		...find(ctx, root, "**/Info.plist").map((path) => ({
			path,
			re: PLIST_KEY,
		})),
	].filter((m) => own(m.path));
};

/** The candidates that hold a literal marketing version. */
const literals = (ctx: Ctx, root: string): Manifest[] =>
	candidates(ctx, root).filter(
		({ path, re }) => (ctx.fs.read(path) ?? "").search(re) >= 0,
	);

/** Roots of XcodeGen specs and Xcode projects. */
const appRoots = (ctx: Ctx): Set<string> =>
	new Set(
		ctx.fs
			.glob([
				"project.{yml,yaml}",
				"**/project.{yml,yaml}",
				PBXPROJ,
				`**/${PBXPROJ}`,
			])
			.filter(visible)
			.filter(
				(p) =>
					p.endsWith(".pbxproj") || /^targets:/m.test(ctx.fs.read(p) ?? ""),
			)
			.map((p) => dirOf(p.endsWith(".pbxproj") ? dirOf(p) : p)),
	);

/** Roots of `Package.swift` files that are no app root. */
const packageRoots = (ctx: Ctx): string[] => {
	const apps = appRoots(ctx);

	return ctx.fs
		.glob([PACKAGE, `**/${PACKAGE}`])
		.filter(visible)
		.map((p) => (p === PACKAGE ? "." : rootOf(p, PACKAGE)))
		.filter((root) => !apps.has(root));
};

/** Source without comments; string literals stay intact. */
const stripComments = (source: string): string =>
	source.replace(/"(?:\\.|[^"\\])*"|\/\/.*|\/\*[\s\S]*?\*\//g, (m) =>
		m.startsWith('"') ? m : "",
	);

const packageName = (source: string): string | undefined =>
	/Package\s*\([\s\S]*?\bname:\s*"([^"]*)"/.exec(stripComments(source))?.[1];

const record = (value: unknown): Record<string, unknown> =>
	typeof value === "object" && value !== null
		? (value as Record<string, unknown>)
		: {};

/** Local package references of a unit: `rel` is relative to the unit root. */
const localPackages = (
	ctx: Ctx,
	root: string,
): { rel: string; reason: string }[] => {
	const links: { rel: string; reason: string }[] = [];

	const manifest = ctx.fs.read(joinRoot(root, PACKAGE));
	for (const m of stripComments(manifest ?? "").matchAll(
		/\.package\s*\([^)]*?\bpath:\s*"([^"]+)"/g,
	)) {
		links.push({ rel: m[1] ?? "", reason: `package: ${m[1] ?? ""}` });
	}

	for (const path of find(ctx, root, XCODEGEN)) {
		try {
			const doc = record(parseYaml(ctx.fs.read(path) ?? ""));
			const packages = record(doc["packages"]);
			const local = doc["localPackages"];
			for (const rel of Array.isArray(local) ? local : []) {
				if (typeof rel === "string") {
					links.push({ rel, reason: `localPackages: ${rel}` });
				}
			}

			for (const [name, spec] of Object.entries(packages)) {
				const rel = record(spec)["path"];
				if (typeof rel === "string") {
					links.push({ rel, reason: `packages: ${name}` });
				}
			}
		} catch (error) {
			const reason = error instanceof Error ? error.message : String(error);
			ctx.log.warn(`invalid YAML in ${path}: ${reason}`);
		}
	}

	for (const path of find(ctx, root, PBXPROJ)) {
		const section =
			/Begin XCLocalSwiftPackageReference section([\s\S]*?)End XCLocalSwiftPackageReference section/.exec(
				ctx.fs.read(path) ?? "",
			)?.[1] ?? "";
		for (const m of section.matchAll(/relativePath = "?([^";]+)"?;/g)) {
			links.push({ rel: m[1] ?? "", reason: `package: ${m[1] ?? ""}` });
		}
	}

	return links;
};

const validatePlan = (ctx: Ctx, plan: Plan): string[] => {
	const apps = appRoots(ctx);
	const warnings: string[] = [];
	for (const unit of plan.units) {
		if (unit.plugin !== "swift" || unit.next === null || !apps.has(unit.path)) {
			continue;
		}

		const found = literals(ctx, unit.path);
		if (found.length === 0) {
			const checked = candidates(ctx, unit.path).map((m) => m.path);
			warnings.push(
				`unit "${unit.id}" has no literal MARKETING_VERSION and is versioned through tags; checked: ${checked.join(", ") || "no files"}`,
			);
		}

		const values = new Set(
			found.map((m) => versionFile(m).read(ctx.fs.read(m.path) ?? "")),
		);
		if (values.size > 1) {
			warnings.push(
				`unit "${unit.id}" has version files that disagree: ${[...values].join(", ")}`,
			);
		}

		if (!STORE_VERSION.test(unit.next)) {
			warnings.push(
				`unit "${unit.id}" plans ${unit.next}, which the App Store rejects; it accepts one to three integers`,
			);
		}
	}

	return warnings;
};

export const swiftPlugin = definePlugin({
	apiVersion: 1,
	name: "swift",
	options: NO_OPTIONS,
	discover: (ctx) => {
		const apps = appRoots(ctx);
		const packages = packageRoots(ctx);

		return [
			...[...apps].map((root): UnitDraft => ({
				id: defaultUnitId(root, ctx.repo.name),
				root,
				version: literals(ctx, root).length > 0 ? "file" : "tag",
				meta: { kind: "app" },
			})),
			...packages.map((root): UnitDraft => {
				const name = packageName(ctx.fs.read(joinRoot(root, PACKAGE)) ?? "");

				return {
					id: defaultUnitId(root, ctx.repo.name),
					root,
					version: "tag",
					meta: {
						kind: "package",
						...(name === undefined ? {} : { packageName: name }),
					},
				};
			}),
		];
	},
	edges: (ctx, units) => {
		const byRoot = new Map(
			units.filter((u) => u.plugin === "swift").map((u) => [u.root, u]),
		);

		const edges: EdgeDraft[] = [];
		for (const to of byRoot.values()) {
			for (const { rel, reason } of localPackages(ctx, to.root)) {
				const target = resolvePath(to.root, rel);
				edges.push(
					...edgeBetween(
						target === undefined ? undefined : byRoot.get(target),
						to,
						{ reason, pinned: true, kind: "runtime" },
					),
				);
			}
		}

		return edges;
	},
	versionFiles: (ctx, unit) =>
		unit.meta["swift"]?.["kind"] === "app"
			? literals(ctx, unit.root).map(versionFile)
			: [],
	inputs: () => ({
		global: [
			"Package.resolved",
			".swift-version",
			".swiftlint.yml",
			".swift-format",
			"*.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved",
			"*.xcworkspace/xcshareddata/swiftpm/Package.resolved",
		],
	}),
	validate: validatePlan,
});
