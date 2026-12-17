# tallyrelease - Development Guide

tallyrelease computes affected build units and release plans for monorepos and single repos. User docs live in `docs/` (index `docs/README.md`), the full design is in `docs/design.md`. This repo releases itself with tallyrelease.

Issues for this repository live in the Linear team **tallyrelease** (`TARE`).

## Toolchain

`.config/mise.toml` is the only toolchain version pin. Yarn's version comes from `packageManager` in `package.json`. `mise run setup-dev` installs the dependencies and the git hooks.

[hk](https://hk.jdx.dev/) runs the git hooks (`.config/hk.pkl`): formatters and linters on pre-commit, conventional commit format on commit-msg. When a hook fails, fix the cause instead of skipping it.

## Packages

Yarn 4 monorepo with Turbo orchestration. Names in parentheses are used for `turbo --filter`:

- `packages/core` (`@tallyrelease/core`) - pure planning core and the plugin contract. Exports include `.`, `./testing` (fakes: `memoryFs`, `memoryCtx`, `memoryGit`) and `./testing/conformance`.
- `packages/cli` (`@tallyrelease/cli`) - imperative shell, binary `tallyrelease`. Config loading, git, forge (typed `ForgeError`s), CI integration through `CiProvider` (`src/ci/provider.ts`, GitHub Actions only). Exports include `main(argv, deps)` and `createProgram(deps)`, the commander program builder used by the docs generator.
- `packages/plugins` (`@tallyrelease/plugins`) - built-in plugins (`node`, `php`, `go`, `kustomize`, `terraform`, `dart`, `changesets`). Exports only `builtinPlugins`.
- `packages/tsconfig` (`@internal/tsconfig`) - shared TypeScript configs.
- `packages/docs` (`@internal/docs`) - private generators for `docs/cli.md`, `docs/configuration.md`, `docs/release-list.md`, `docs/errors.md` and the git history SVGs in `docs/assets/` (from `docs/assets/histories/*.json`), run with Node type stripping.

## Commands

```bash
yarn build                    # Build all packages
yarn fix                      # Fix linting and formatting, and regenerate docs
yarn check                    # Format, lint, sort, typecheck, core purity and docs freshness checks
yarn test-unit                # Unit tests (all packages), needs a prior yarn build
yarn turbo test-integration   # Integration tests (cli)
yarn clean                    # Remove build artifacts
mise run setup-dev            # Install dependencies and git hooks
```

## Purity rules

- Core does no I/O. It reads files and git only through injected `ReadonlyFs`, `Ctx` and `GitReader`.
- Core `src/**` (except specs) must not import Node builtins or `@tallyrelease/cli`, and must not use `process`, `fetch`, `require` or `Buffer` (ESLint). Core `tsconfig.build.json` sets `"types": []`.
- `yarn workspace @tallyrelease/core check:purity` runs `tools/check-purity.mjs`, which bundles `src/index.ts` with esbuild for the neutral platform and fails on any Node builtin, including transitive ones. It runs as part of `yarn check`. `test/purity/violation.ts` is a deliberate violation used by `test/purity.spec.ts`.
- Built-in plugins (`packages/plugins/src/**`) use only `@tallyrelease/core` public API and other files of the package; lint forbids Node builtins, `@tallyrelease/cli` and relative imports out of `src/`, and `yarn workspace @tallyrelease/plugins check:purity` bundles `src/index.ts` the same way.

## Testing

- Prefer fakes at seams over module mocks. Do not use `vi.mock` for modules and do not add `vitest-mock-extended`.
- Core: scenarios are YAML in `packages/core/test/scenarios/` served by `memoryGit`, `memoryFs`, `memoryCtx`.
- Cli: `main(argv, deps)` takes `deps = { env, cwd, stdout, stderr, git?, fs?, fsAt?, forge? }`. Most integration scenarios run in-process with `memoryGit`, `memoryFs` and a `fakeForge`. A few end-to-end tests use real git in tmp repos.
- `gitReaderConformance(makeReader)` runs against `memoryGit` and the real reader.
- Unit test projects are named `<package>#unit`, integration projects `<package>#integration` (`*.integration-spec.ts`).
- Keep tests and harnesses small.

## Conventions

- Node >=24, ESM only, Apache-2.0.
- Commits follow Conventional Commits; tallyrelease versions `packages/core`, `packages/cli` and `packages/plugins` as the fixed group `tallyrelease` (one version) through release PRs on `tallyrelease/release/main/shared`.
- Raise `E_*`/`W_*` codes through `coreCodes` or `cliCodes` (`src/codes.ts`). A new code needs a `cause` and `fix` entry, then `yarn fix` regenerates `docs/errors.md`. Codes are never renamed or removed.
- Complete config examples in docs start with `# tallyrelease.yaml` (or the `# yaml-language-server:` modeline) and are validated against the schema by a test in `packages/docs`. Snippets that are not complete configs do not carry the line.
- Keep comments short and about the current code.
