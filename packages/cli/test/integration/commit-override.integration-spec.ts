import { describe, expect, it } from "vitest";

import { fakeForge, memoryRemote } from "./harness/fake-forge.js";
import { memoryRepo } from "./harness/memory-repo.js";
import { runCli } from "./harness/run-cli.js";
import { ForgeError } from "../../src/index.js";
import { planSchema } from "../../src/plan-schema.js";

import type { FakePr } from "./harness/fake-forge.js";
import type { Forge } from "../../src/index.js";
import type { Dag } from "@tallyrelease/core/testing";

const dag: Dag = {
	commits: [
		{
			id: "c0",
			files: {
				"tallyrelease.yaml": `
plugins: {}
units:
  packages/a: { id: a, release: true }
branches:
  - { name: main, line: default }
`,
				"packages/a/x.ts": "0",
			},
		},
		{
			id: "c1",
			message: "fix(a): typo (#5)",
			files: { "packages/a/x.ts": "1" },
		},
	],
	tags: [{ name: "a-v1.0.0", commit: "c0" }],
};

const env = {
	GITHUB_TOKEN: "t",
	GITHUB_SERVER_URL: "https://github.com",
	GITHUB_REPOSITORY: "acme/repo",
};

const pr5: FakePr = {
	number: 5,
	url: "pull/5",
	head: "feature",
	headSha: "c1",
	base: "main",
	title: "fix(a): typo",
	body: "BEGIN_COMMIT_OVERRIDE\nfeat(a): add search\nEND_COMMIT_OVERRIDE",
	labels: [],
	state: "closed",
	comments: [],
	mergedAt: null,
	mergeCommitSha: null,
};

const forgeWith = (prs: FakePr[]): Forge => {
	const remote = memoryRemote();
	remote.prs.push(...prs);

	return fakeForge([], remote);
};

const run = async (
	args: string[],
	forge: Forge = forgeWith([pr5]),
	runEnv: Record<string, string> = env,
) => await runCli(args, { ...memoryRepo(dag), forge, env: runEnv });

const planOf = async (forge?: Forge, runEnv?: Record<string, string>) => {
	const result = await run(["plan", "--json"], forge, runEnv);
	expect(result).toMatchObject({ code: 0 });

	return {
		unit: planSchema
			.parse(JSON.parse(result.stdout))
			.units.find((u) => u.id === "a"),
		stderr: result.stderr,
	};
};

describe("commit overrides", () => {
	it("plans the override block of the commit's PR", async () => {
		const { unit } = await planOf();
		expect(unit).toMatchObject({
			bump: "minor",
			next: "1.1.0",
			changes: [expect.objectContaining({ subject: "add search", pr: 5 })],
		});
	});

	it("uses the commit message without a token", async () => {
		const { GITHUB_TOKEN: _, ...noToken } = env;
		const { unit } = await planOf(undefined, noToken);
		expect(unit).toMatchObject({
			bump: "patch",
			changes: [expect.objectContaining({ subject: "typo" })],
		});
	});

	it("uses the commit message when the PR does not exist", async () => {
		const { unit, stderr } = await planOf(forgeWith([]));
		expect(unit).toMatchObject({ bump: "patch" });
		expect(stderr).not.toContain("W_FORGE_ERROR");
	});

	it("warns in read-only commands and fails in privileged ones on forge errors", async () => {
		const failing: Forge = {
			...forgeWith([pr5]),
			prBody: () => Promise.reject(new ForgeError("boom", 500)),
		};
		const { unit, stderr } = await planOf(failing);
		expect(unit).toMatchObject({ bump: "patch" });
		expect(stderr.split("warning[W_FORGE_ERROR]")).toHaveLength(2);

		const pr = await run(["pr", "--dry-run"], failing);
		expect(pr.code).toBe(1);
		expect(pr.stderr).toContain("boom");
	});

	it("reads each PR body once per session", async () => {
		const forge = forgeWith([pr5]);
		let calls = 0;
		const counting: Forge = {
			...forge,
			prBody: async (repo, number) => {
				calls += 1;

				return await forge.prBody(repo, number);
			},
		};
		expect(await run(["explain", "a"], counting)).toMatchObject({ code: 0 });
		expect(calls).toBe(1);
	});
});
