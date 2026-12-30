# NovaJS — LLM Contribution Guide

> Guidance for LLMs/agents contributing to NovaJS. Follow these rules in addition to `CONTRIBUTING.md`.

## 1. Project layout

- Monorepo (pnpm workspaces): `packages/*` (engine), `examples/*`, `website/` (VitePress docs), `plugins/` (registry docs only).
- npm scope: `@novajs-engine`. Package source lives in `packages/`, not `plugins/`.
- TypeScript strict mode. Each package builds with `tsc -p tsconfig.json` to `dist/`.

## 2. Workflow

1. `pnpm install` (root).
2. Make focused changes in `packages/<name>/src`.
3. `pnpm -r build` and `pnpm -r test` must pass before committing.
4. Commit with a clear conventional message (`feat:`, `fix:`, `perf:`, `docs:`, `chore:`).
5. Push to `main`.

## 3. Rules

- **Surgical changes**: touch only what the request requires. Don't refactor adjacent code.
- **No speculative features**: minimum code that solves the problem.
- **Tests**: add/update tests for behavior changes. Place tests as `src/*.test.ts` (Vitest). Exclude them from `tsconfig.json` (`"exclude": ["src/**/*.test.ts", "src/**/*.bench.ts"]`).
- **Type safety**: avoid `any` in public APIs; prefer interfaces. Use `unknown` + narrowing.
- **Errors**: use the shared hierarchy in `packages/core/src/Errors.ts` (`NovaJSError`, `NovaJSEngineError`, `NovaJSNotFoundError`, `NovaJSInvalidStateError`) with a stable `code`.
- **Events**: type via `EventEmitter<T>` with a typed event map.
- **Renderer contract**: depend on the `Renderer` interface, never a concrete renderer.
- **No `window`/`document` in SSR-unsafe constructors** without guards.
- **Don't publish to npm** without explicit permission. When publishing, use `pnpm publish` (rewrites `workspace:*`), not `npm publish`.
- **Version bumps**: new public features → minor; bug fixes → patch. Keep `plugins/README.md` registry table in sync with package versions.

## 4. Conventions

- File naming: `PascalCase.ts` for classes, `camelCase.ts` for utilities.
- Imports use `.js` extensions (ESM).
- Export public API from `src/index.ts`.
- Keep packages dependency-light; prefer `workspace:*` for internal deps.
- Tests live next to source: `src/foo.test.ts`.

## 5. Common pitfalls

- `workspace:*` published via `npm publish` is NOT rewritten — use `pnpm publish`.
- Vitest transforms TS via esbuild; `private` is compile-time only, so private methods are callable at runtime in tests.
- Scene `entities` is the unsorted source of truth; use `getSortedEntities()` (private) internally; sort is cached by signature.
- `Game.start()` calls `stop()` first — don't call `stop()` redundantly in a way that double-fires `onExit`.
- `Scene.update`/`render` sort by `layer` then `z`; mutating `z`/`layer` mid-frame triggers re-sort next access.
- `input.endFrame()` must be called once per frame.
- `delta` is seconds, not milliseconds.

## 6. Docs

- Website docs live in `website/guide/*.md` (VitePress). Build with `pnpm build` in `website/`.
- Update `README.md` and `CHANGELOG.md` for user-visible changes.
- Keep `plugins/README.md` registry table in sync.

## 7. When in doubt

- Run `pnpm -r build && pnpm -r test` before committing.
- Prefer the smallest change that solves the problem.
- Don't add features beyond what was requested.