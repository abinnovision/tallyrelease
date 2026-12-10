import { describe, expect, it } from "vitest";

import { computePlan } from "./plan.js";
import { memoryFs, memoryGit } from "./testing/index.js";
import { versionFileDrift } from "./version-files.js";
import { loadWorkspace } from "./workspace.js";

import type { VersionFile } from "./plugin.js";

const drift = async (
	file: string,
	tags: string[],
	read: VersionFile["read"] | null = (content) => content.trim() || undefined,
) => {
	const git = memoryGit({
		commits: [{ id: "c0", message: "fix: a", files: { "a/v": file } }],
		tags: tags.map((name) => ({ name, commit: "c0" })),
	});
	const fs = memoryFs(git.tree("c0"));
	const workspace = await loadWorkspace({
		config: {
			plugins: { stub: {} },
			defaults: { release: true },
		},
		plugins: [
			{
				apiVersion: 1,
				name: "stub",
				discover: () => [{ id: "a", root: "a", version: "file" }],
				versionFiles: () => [
					{ path: "a/v", ...(read && { read }), write: (_, next) => next },
				],
			},
		],
		fs,
		repo: { name: "demo" },
	});
	const plan = await computePlan(workspace, git, {
		tool: "test",
		branch: "main",
		head: "c0",
		base: null,
		baseSource: "cli",
		fs,
		all: true,
	});

	return (await versionFileDrift(workspace, git, { plan, fs })).map(
		(w) => w.code,
	);
};

describe("versionFileDrift", () => {
	it("accepts the base tag and a newer merged cut", async () => {
		expect(await drift("1.0.0", ["a-v1.0.0"])).toEqual([]);
		expect(await drift("1.1.0-rc.0", ["a-v1.0.0", "a-v1.1.0-rc.0"])).toEqual(
			[],
		);
	});

	it("warns when the file differs from the tags", async () => {
		expect(await drift("0.9.0", ["a-v1.0.0"])).toEqual([
			"W_VERSION_FILE_DRIFT",
		]);
		expect(await drift("1.1.0-rc.0", ["a-v1.0.0"])).toEqual([
			"W_VERSION_FILE_DRIFT",
		]);
	});

	it("skips untagged units, files without read and undefined reads", async () => {
		expect(await drift("3.4.2", [])).toEqual([]);
		expect(await drift("0.9.0", ["a-v1.0.0"], null)).toEqual([]);
		expect(await drift("", ["a-v1.0.0"])).toEqual([]);
	});
});
