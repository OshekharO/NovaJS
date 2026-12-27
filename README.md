# NovaJS

A modular, TypeScript-first 2D game engine for the web.

Simple enough to create your first game in minutes. Powerful enough to build complete 2D games.

## Features

- Consistent game lifecycle (Game, Scene, Entity, Component).
- Canvas 2D renderer with a swappable `Renderer` interface.
- Input handling (keyboard + pointer).
- Asset loading (images, JSON).
- Vector math and rectangles.
- Physics and AABB collision.
- Sprite animation and audio.
- Plugin and event system.
- Debug overlay.

## Packages

| Package | Description |
|---------|-------------|
| `@novajs/core` | Game, Scene, Entity, Component, Renderer, events |
| `@novajs/renderer-canvas` | Canvas 2D renderer |
| `@novajs/math` | Vector2, Rect |
| `@novajs/input` | Keyboard + pointer input |
| `@novajs/assets` | Asset loading |
| `@novajs/physics` | Physics and collision |
| `@novajs/animation` | Sprite animations |
| `@novajs/audio` | Sound effects |
| `@novajs/debug` | Debug overlay |

## Quick start

```bash
pnpm add @novajs/core @novajs/renderer-canvas
```

```ts
import { Game, Scene, Entity } from "@novajs/core";
import { CanvasRenderer } from "@novajs/renderer-canvas";

const canvas = document.querySelector("canvas")!;
const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });
const game = new Game({ renderer, background: "#111827" });

class MainScene extends Scene {
  create() {
    this.add(new Entity({ x: 100, y: 100, width: 50, height: 50, color: "#4ade80" }));
  }
}

game.start(new MainScene());
```

## Examples

- `examples/hello-world` - moving square.
- `examples/platformer` - platformer template.
- `examples/shooter` - top-down shooter.

Run an example:

```bash
pnpm --filter novajs-example dev
```

## Development

```bash
pnpm install
pnpm -r build
pnpm -r test
```

## Documentation

See `docs/api.md` for the API reference.

## Contributing

See `CONTRIBUTING.md`.

## License

MIT. See `LICENSE`.
