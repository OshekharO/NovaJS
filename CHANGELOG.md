# Changelog

## 1.0.0
- Stable API and semantic versioning.
- All packages published to npm as `@novajs-engine/*`.
- Complete documentation website.
- Migration guide available.
- Performance benchmarks.

## 0.9.0 (in progress)
- Performance benchmarks (core, physics).
- Security/dependency audit clean (pnpm audit).
- npm install verified via create-novajs.
- API docs on website (VitePress).

## 0.8.0 (in progress)
- Gamepad support in input package.
- Tilemap collision resolution in physics.
- Animation state management (Animator).
- Particles package (emitter, update, render).
- Layering via entity z-order.

## 0.6.0 (in progress)
- Added `create-novajs` scaffolding CLI with a starter template.
- Hot reload provided via Vite in the starter template.
- Added useful error messages in core Game (missing renderer/scene).
- TypeScript and JavaScript examples available in `examples/`.

## 0.5.1 (unreleased)
- Core: added lifecycle integration tests (scene transitions, entity/component cleanup).
- Core: fixed spurious `scene:stop` event emitted on fresh `Game.start()`.
- Docs: configured custom domain nova.js.org for GitHub Pages.

## 0.5.0
- Debug overlay package.
- Platformer example template.

## 0.4.0
- Plugin system and event emitter.
- Lifecycle events.

## 0.3.0
- Physics package (AABB collision, gravity).
- Animation package (sprite animations).
- Audio package (Web Audio player).

## 0.2.0
- Math package (Vector2, Rect).
- Input package (keyboard + pointer).
- Assets package (image/JSON loader).
- Sprite rendering (drawImage).

## 0.1.0
- Initial core and renderer-canvas.
- Game lifecycle, scenes, entities, components.
- Hello-world example.
