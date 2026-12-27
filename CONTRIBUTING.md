# Contributing to NovaJS

Thank you for your interest in contributing. This guide explains how to get started.

## Getting started

1. Fork the repository and clone your fork.
2. Install dependencies: `pnpm install`.
3. Build all packages: `pnpm -r build`.
4. Run tests: `pnpm -r test`.

## Development workflow

- Create a feature branch from `main`.
- Keep changes focused and minimal.
- Add or update tests for any behavior change.
- Run `pnpm -r build` and `pnpm -r test` before opening a PR.
- Open a pull request with a clear title and description.

## Code style

- TypeScript with `strict` enabled.
- Prefer small, focused modules.
- Follow existing naming conventions.
- Avoid unnecessary abstractions.

## Contributing Plugins

NovaJS has two kinds of plugins:

### Official Plugins
Maintained by the core team, published under `@novajs-engine/*` from `packages/`.

1. Create your package under `packages/` (see `packages/hud/` for a template).
2. Implement the `Plugin` interface: `name` + `install(game)`.
3. Add an entry to the official table in `plugins/README.md`.
4. Run `pnpm -r build` and `pnpm -r test` before opening a PR.
5. Open a pull request.

### Community Plugins
Published to npm under your own org/name, listed in the community table.

1. Publish your plugin to npm.
2. Add an entry to the community table in `plugins/README.md` with your repo link.
3. Open a pull request.

## Reporting issues

- Use GitHub Issues for bugs and feature requests.
- Include reproduction steps and environment details.

## License

By contributing, you agree that your contributions are licensed under the MIT License.
