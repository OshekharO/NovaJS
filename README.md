# NovaJS

![NovaJS Banner](docs/logo.png "NovaJS Banner")

[![npm version](https://img.shields.io/npm/v/@novajs-engine/core.svg)](https://www.npmjs.com/package/@novajs-engine/core)
[![license](https://img.shields.io/npm/l/@novajs-engine/core.svg)](LICENSE)
[![docs](https://img.shields.io/badge/docs-online-blue)](https://nova.js.org)

**NovaJS** is a modular, TypeScript-first 2D game engine for the web. Code-first, no editor required: you build games with TypeScript or JavaScript, and the engine runs them in the browser.

> Simple enough to create your first game in minutes. Powerful enough to build complete 2D games.

## Why NovaJS?

- **Modular** — install only what you use. Core + a renderer is ~all you need to start; add physics, audio, particles, etc. when you need them.
- **TypeScript-first** — written in TS, ships type definitions, strict mode.
- **Code-first** — no visual editor, no lock-in. Your game is plain code in a git repo.
- **Swappable renderer** — depend on the `Renderer` interface, not a concrete implementation.
- **Batteries included** — input, physics, animation, audio, assets, tweening, object pooling, debug overlay.

## Packages

All packages are published under the `@novajs-engine` scope and are versioned together.

| Package | Description |
|---|---|
| `@novajs-engine/core` | Game, Scene, Entity, Component, Renderer, events, errors |
| `@novajs-engine/renderer-canvas` | Canvas 2D renderer (HiDPI, batching, camera) |
| `@novajs-engine/math` | `Vector2`, `Rect` |
| `@novajs-engine/input` | Keyboard, pointer, gamepad + action mapping with rebinding |
| `@novajs-engine/assets` | Image/JSON loading, `TextureAtlas` |
| `@novajs-engine/physics` | Gravity, AABB collision, tilemap resolution |
| `@novajs-engine/animation` | Sprite animations + `Animator` state machine |
| `@novajs-engine/audio` | Web Audio loading & playback |
| `@novajs-engine/particles` | Particle emitters |
| `@novajs-engine/tween` | Tweening with easing |
| `@novajs-engine/object-pool` | Object pooling |
| `@novajs-engine/debug` | Debug overlay |
| `@novajs-engine/create-novajs` | Project scaffolding CLI |

## Quick start

```bash
npm create novajs-engine@latest my-game
cd my-game
npm install
npm run dev
```

Or wire it up manually:

```bash
npm install @novajs-engine/core @novajs-engine/renderer-canvas
```

```ts
import { Game, Scene, Entity } from "@novajs-engine/core";
import { CanvasRenderer } from "@novajs-engine/renderer-canvas";

const canvas = document.querySelector<HTMLCanvasElement>("#game")!;
const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });
const game = new Game({ renderer, background: "#111827" });

class MainScene extends Scene {
  create() {
    this.add(new Entity({ x: 100, y: 100, width: 50, height: 50, color: "#4ade80" }));
  }
}

game.start(new MainScene());
```

Install everything at once:

```bash
npm install @novajs-engine/core @novajs-engine/renderer-canvas @novajs-engine/input @novajs-engine/physics @novajs-engine/animation @novajs-engine/particles @novajs-engine/audio @novajs-engine/assets @novajs-engine/math @novajs-engine/tween @novajs-engine/object-pool @novajs-engine/debug
```

## Documentation

- 📖 [Docs site](https://nova.js.org) — guides, tutorials, API reference.
- [Getting Started](website/guide/getting-started.md) · [Your First Game](website/guide/your-first-game.md) · [API Reference](website/guide/api-reference.md)
- [LLM Guide](LLM_GUIDE.md) — how to build games with NovaJS (for LLMs/agents).
- [LLM Contributing Guide](LLM_CONTRIBUTING.md) — contribution rules for LLMs/agents.

## Examples

| Example | Description |
|---|---|
| `examples/hello-world` | Moving square |
| `examples/platformer` | Platformer template |
| `examples/platformer-complete` | Full platformer |
| `examples/demo-game` | Demo game |
| `examples/shooter` | Top-down shooter |

Run an example:

```bash
pnpm --filter <example-name> dev
```

## Development

```bash
pnpm install
pnpm -r build
pnpm -r test
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT — see [LICENSE](LICENSE).