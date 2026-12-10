import { memoryCtx } from "@tallyrelease/core/testing";
import { describe, expect, it } from "vitest";

import { swiftPlugin } from "./plugin.js";

import type { Plan, Unit } from "@tallyrelease/core";

const unit = (id: string, root: string, kind: string): Unit => ({
	id,
	root,
	plugin: "swift",
	include: [],
	exclude: [],
	version: "file",
	scheme: "semver",
	tagFormat: "",
	propagate: "auto",
	tags: [],
	initialVersion: null,
	meta: { swift: { kind } },
});

const SPEC = `name: Workbar
packages:
  WorkbarKit:
    path: WorkbarKit
  Remote:
    url: https://example.com/remote.git
settings:
  base:
    MARKETING_VERSION: "0.5.0" # app
    CURRENT_PROJECT_VERSION: 1
targets:
  Workbar: {}
`;

const PBX = `/* Begin XCLocalSwiftPackageReference section */
\t\tAAA /* XCLocalSwiftPackageReference "Kit" */ = {
\t\t\tisa = XCLocalSwiftPackageReference;
\t\t\trelativePath = Kit;
\t\t};
/* End XCLocalSwiftPackageReference section */
\t\t\t\tMARKETING_VERSION = 1.4.0;
\t\t\t\tMARKETING_VERSION = "1.0";
\t\t\t\tMARKETING_VERSION = "$(inherited)";
`;

const KIT = `// swift-tools-version:5.9
import PackageDescription
// Package(name: "Wrong")
let package = Package(
    name: "WorkbarKit",
    dependencies: [
        .package(url: "https://github.com/a/b", from: "1.0.0"),
        // .package(path: "../Ghost"),
        .package(name: "Util", path: "../Util"),
        /* .package(path: "../Block") */
    ]
)
`;

const files = {
	"project.yml": SPEC,
	"WorkbarKit/Package.swift": KIT,
	"Util/Package.swift": 'let package = Package(name: "Util")',
	"Ghost/Package.swift": 'let package = Package(name: "Ghost")',
	"Pods/X/Package.swift": "",
	".build/Package.swift": "",
};

describe("swift discovery", () => {
	it("finds the app and packages outside skipped directories", async () => {
		const units = await swiftPlugin.discover?.(
			memoryCtx({ files, repo: "workbar" }),
		);
		expect(units).toEqual([
			{
				id: "workbar",
				root: ".",
				version: "file",
				meta: { kind: "app" },
			},
			{
				id: "Ghost",
				root: "Ghost",
				version: "tag",
				meta: { kind: "package", packageName: "Ghost" },
			},
			{
				id: "Util",
				root: "Util",
				version: "tag",
				meta: { kind: "package", packageName: "Util" },
			},
			{
				id: "WorkbarKit",
				root: "WorkbarKit",
				version: "tag",
				meta: { kind: "package", packageName: "WorkbarKit" },
			},
		]);
	});

	it("uses tags for an app without a literal version", async () => {
		const units = await swiftPlugin.discover?.(
			memoryCtx({
				files: {
					"App.xcodeproj/project.pbxproj": "MARKETING_VERSION = $(X);",
				},
			}),
		);
		expect(units?.[0]).toMatchObject({ root: ".", version: "tag" });
	});

	it("lets an app manifest win over Package.swift in the same root", async () => {
		const units = await swiftPlugin.discover?.(
			memoryCtx({ files: { "project.yml": SPEC, "Package.swift": KIT } }),
		);
		expect(units?.map((u) => u.meta?.["kind"])).toEqual(["app"]);
	});

	it("ignores a project.yml without targets", async () => {
		const units = await swiftPlugin.discover?.(
			memoryCtx({ files: { "project.yml": "name: x\n" } }),
		);
		expect(units).toEqual([]);
	});
});

describe("swift edges", () => {
	const units = [
		unit("workbar", ".", "app"),
		unit("WorkbarKit", "WorkbarKit", "package"),
		unit("Util", "Util", "package"),
	];
	const edge = (from: string, to: string, reason: string) => ({
		from,
		to,
		reason,
		pinned: true,
		kind: "runtime",
	});

	it("links XcodeGen and Package.swift local packages, ignoring comments and remotes", async () => {
		expect(await swiftPlugin.edges?.(memoryCtx({ files }), units)).toEqual([
			edge("WorkbarKit", "workbar", "packages: WorkbarKit"),
			edge("Util", "WorkbarKit", "package: ../Util"),
		]);
	});

	it("links pbxproj local package references", async () => {
		const edges = await swiftPlugin.edges?.(
			memoryCtx({
				files: {
					"App.xcodeproj/project.pbxproj": PBX,
					"Kit/Package.swift": "",
				},
			}),
			[unit("app", ".", "app"), unit("Kit", "Kit", "package")],
		);
		expect(edges).toEqual([edge("Kit", "app", "package: Kit")]);
	});

	it("links XcodeGen localPackages", async () => {
		const edges = await swiftPlugin.edges?.(
			memoryCtx({
				files: { "project.yml": "localPackages: [Kit]\ntargets: {}\n" },
			}),
			[unit("app", ".", "app"), unit("Kit", "Kit", "package")],
		);
		expect(edges).toEqual([edge("Kit", "app", "localPackages: Kit")]);
	});
});

describe("swift version files", () => {
	const app = unit("workbar", ".", "app");
	const paths = async (f: Record<string, string>) =>
		(await swiftPlugin.versionFiles?.(memoryCtx({ files: f }), app))?.map(
			(v) => v.path,
		);
	const ctx = { unit: app, units: [], versions: new Map<string, string>() };

	it("collects specs, projects, xcconfig and literal plists outside nested units", async () => {
		expect(
			await paths({
				"project.yml": SPEC,
				"App.xcodeproj/project.pbxproj": PBX,
				"Config/App.xcconfig": "MARKETING_VERSION = 2.0\n",
				"Config/Old.xcconfig":
					"// MARKETING_VERSION = 1.0\nOLD_MARKETING_VERSION = 1.0\n",
				"A/Info.plist":
					"<key>CFBundleShortVersionString</key>\n<string>1.0</string>",
				"B/Info.plist":
					"<key>CFBundleShortVersionString</key><string>$(MARKETING_VERSION)</string>",
				"Kit/Package.swift": 'let package = Package(name: "Kit")',
				"Kit/Res/Info.plist":
					"<key>CFBundleShortVersionString</key><string>1.0</string>",
				"Pods/C/Info.plist":
					"<key>CFBundleShortVersionString</key><string>1.0</string>",
			}),
		).toEqual([
			"project.yml",
			"App.xcodeproj/project.pbxproj",
			"Config/App.xcconfig",
			"A/Info.plist",
		]);
	});

	it("returns none for a package unit", async () => {
		expect(
			await swiftPlugin.versionFiles?.(
				memoryCtx({ files }),
				unit("k", "WorkbarKit", "package"),
			),
		).toEqual([]);
	});

	it("reads and writes the XcodeGen version, keeping quotes and comments", async () => {
		const [file] =
			(await swiftPlugin.versionFiles?.(
				memoryCtx({ files: { "project.yml": SPEC } }),
				app,
			)) ?? [];
		expect(file?.read?.(SPEC)).toBe("0.5.0");
		expect(file?.write(SPEC, "0.5.1", ctx)).toContain(
			'MARKETING_VERSION: "0.5.1" # app',
		);
	});

	it("reads the highest pbxproj value and rewrites every literal", async () => {
		const [file] =
			(await swiftPlugin.versionFiles?.(
				memoryCtx({ files: { "App.xcodeproj/project.pbxproj": PBX } }),
				app,
			)) ?? [];
		expect(file?.read?.(PBX)).toBe("1.4.0");
		const out = file?.write(PBX, "1.5.0", ctx);
		expect(out).toContain("MARKETING_VERSION = 1.5.0;");
		expect(out).toContain('MARKETING_VERSION = "1.5.0";');
		expect(out).toContain('MARKETING_VERSION = "$(inherited)";');
	});

	it("writes only a literal plist value", async () => {
		const plist =
			"<key>CFBundleShortVersionString</key>\n\t<string>1.0</string>\r\n";
		const [file] =
			(await swiftPlugin.versionFiles?.(
				memoryCtx({ files: { "Info.plist": plist } }),
				app,
			)) ?? [];
		expect(file?.write(plist, "1.1.0", ctx)).toBe(
			plist.replace("1.0", "1.1.0"),
		);
	});
});

describe("swift inputs", () => {
	it("lists root-level resolution and lint files", async () => {
		const inputs = await swiftPlugin.inputs?.(memoryCtx());
		expect(inputs?.global).toContain("Package.resolved");
		expect(inputs?.global).toContain(".swiftlint.yml");
	});
});

describe("swift validate", () => {
	const plan = (id: string, next: string | null): Plan =>
		({ units: [{ id, path: ".", plugin: "swift", next }] }) as unknown as Plan;
	const run = (f: Record<string, string>, next: string | null) =>
		swiftPlugin.validate?.(memoryCtx({ files: f }), plan("app", next));

	it("warns about an app versioned through tags", async () => {
		const out = await run({ "App.xcodeproj/project.pbxproj": "x" }, "1.0.0");
		expect(out).toEqual([
			expect.stringContaining("no literal MARKETING_VERSION"),
		]);
	});

	it("warns when version files disagree", async () => {
		const out = await run(
			{ "project.yml": SPEC, "A.xcconfig": "MARKETING_VERSION = 9.0\n" },
			"1.0.0",
		);
		expect(out).toEqual([expect.stringContaining("disagree")]);
	});

	it("warns about a prerelease version", async () => {
		const out = await run({ "project.yml": SPEC }, "1.0.0-beta.1");
		expect(out).toEqual([expect.stringContaining("App Store")]);
	});

	it("is quiet for a clean release and for no release", async () => {
		expect(await run({ "project.yml": SPEC }, "1.0.0")).toEqual([]);
		expect(await run({ "project.yml": SPEC }, null)).toEqual([]);
	});
});
