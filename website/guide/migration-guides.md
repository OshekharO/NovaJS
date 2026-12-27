# Migration Guides

## From 0.5 to 0.6

- Scope renamed from `@oshekharo` to `@novajs-engine` on npm.
- `Game.start()` no longer emits a spurious `scene:stop` event on first start.
- `Scene.render` and `Scene.update` now sort entities by `z` property.

## From 0.4 to 0.5

- Debug overlay package added (`@novajs-engine/debug`).
- Platformer example template added.

## General

All packages follow semantic versioning. Breaking changes are documented here.