# The swift plugin

The `swift` plugin turns every iOS or macOS app and every Swift package into a unit. For apps it rewrites `MARKETING_VERSION` in the project files on release. Units use the `semver` scheme.

```yaml
# tallyrelease.yaml
plugins:
  swift: {}
```

## Discovery

Paths below a directory that starts with `.` or is named `build`, `DerivedData`, `Pods`, `Carthage`, `SourcePackages` or `checkouts` are skipped. There is one unit per root:

| Manifest                                   | Unit root                         | Version source                                             | Meta                           |
| :----------------------------------------- | :-------------------------------- | :--------------------------------------------------------- | :----------------------------- |
| `project.yml` or `project.yaml` (XcodeGen) | its directory                     | `file` if a literal `MARKETING_VERSION` exists, else `tag` | `kind: app`                    |
| `*.xcodeproj/project.pbxproj`              | the directory of the `.xcodeproj` | same rule                                                  | `kind: app`                    |
| `Package.swift`                            | its directory                     | `tag`, SwiftPM has no version field                        | `kind: package`, `packageName` |

- **App wins.** An app manifest wins over a `Package.swift` in the same root. An XcodeGen spec and a committed generated `.xcodeproj` in one root are one unit, and both are version files.
- **XcodeGen.** A `project.yml` counts only when it has a top-level `targets:` key.
- **Id.** The last segment of the unit root, or the repository name for `.`.
- **Meta.** `meta.swift.kind` is `app` or `package`. For packages `meta.swift.packageName` is the first `name: "<x>"` inside `Package(`, comments ignored.

## Edges

All edges are `runtime` and pinned, because a local package is compiled into its dependent. Remote packages (`.package(url:)`, `packages.<name>.url`) add no edge.

| Source            | Entry                                                        | Reason                 |
| :---------------- | :----------------------------------------------------------- | :--------------------- |
| `Package.swift`   | `.package(path: "<rel>")`, with or without `name:`           | `package: <rel>`       |
| XcodeGen spec     | `packages.<name>.path`                                       | `packages: <name>`     |
| XcodeGen spec     | each entry of `localPackages`                                | `localPackages: <rel>` |
| `project.pbxproj` | `relativePath` in the `XCLocalSwiftPackageReference` section | `package: <rel>`       |

Paths resolve against the unit root. Comments in `Package.swift` are ignored.

For an app with a local package `WorkbarKit`, the units are the app and `WorkbarKit` (build-only), with the edge `WorkbarKit -> app`. A `fix` in `WorkbarKit` is absorbed into the app as a patch. A `feat` also gives a patch, unless `bumps.absorbed: minor` is set.

## Inputs

A change to a file below at the repository root is a global input and affects every unit:

- `Package.resolved`, `.swift-version`, `.swiftlint.yml`, `.swift-format`
- `*.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved`
- `*.xcworkspace/xcshareddata/swiftpm/Package.resolved`

Set `globalInputs: false` on the plugin entry to drop these defaults, or add globs with the top-level `globalInputs` key.

## Version files

Version files exist for app units only. They are the XcodeGen spec, each `project.pbxproj` and every `*.xcconfig` under the unit root with a literal `MARKETING_VERSION` on its own setting line, and every `Info.plist` under the root whose `CFBundleShortVersionString` is a literal. Files inside a nested unit, such as a local package, belong to that unit and are skipped. On release the plugin:

- reads the highest literal value of a file, since test targets in a `project.pbxproj` often keep `1.0`,
- replaces every literal value with the new version, keeping quotes, comments and line endings, and
- leaves values such as `$(MARKETING_VERSION)` untouched.

`CURRENT_PROJECT_VERSION` and `CFBundleVersion` are never written. The build number comes from `buildNumber` in the release list, see [Mobile apps](../mobile.md#ios-and-macos).

## Warnings

The plugin reports `W_PLUGIN` warnings for an app that is released:

- with `version: tag` because no literal `MARKETING_VERSION` was found, naming the files checked,
- while its version files disagree, and
- with a next version that is not one to three dot-separated integers, such as a four-part `calver` version. App Store Connect rejects it. Prerelease builds strip the suffix at build time, see [Mobile apps](../mobile.md#ios-and-macos).

## Version source and tag format

Apps with a literal `MARKETING_VERSION` use `file`, other units use `tag`. Set `units.<root>.version` to override. The tag format is the core default, `{id}-v{version}` or `v{version}` for the unit `.`, unless `defaults.tagFormat` or the unit sets one.

## Schemes

The plugin registers no scheme. Every unit uses `semver` unless `units.<root>.scheme` selects `calver`.

## Options

The plugin has no options. Only the core-owned `globalInputs: false` is accepted on the entry. Other keys fail with [`E_PLUGIN_OPTIONS`](../errors.md#e_plugin_options).

## Limits

Tuist `Project.swift` and CocoaPods `.podspec` files are not read. Add a `versionFiles` pattern for them.

## Example

```yaml
# tallyrelease.yaml
plugins:
  swift: {}
units:
  .: { release: true, buildNumber: {} }
branches:
  - { name: main, line: default, channels: { build: beta } }
```
