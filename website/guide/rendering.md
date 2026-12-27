# Rendering

NovaJS renders through a swappable `Renderer` interface. The default implementation is `CanvasRenderer`.

## CanvasRenderer

```ts
import { CanvasRenderer } from "@novajs-engine/renderer-canvas";

const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });
```

### Features

- **HiDPI support** — automatically scales the backing store by `devicePixelRatio`.
- **Resolution scaling** — pass `resolutionScale` to multiply the backing store (e.g., 2 for crisp UI on low-DPI).
- **Responsive** — listens to `window.resize` and resizes to the canvas's client dimensions.
- **Camera** — pass a `Camera` via `GameOptions.camera` for pan/zoom/rotation.
- **Layers** — entities sort by `layer` then `z` for draw order.
- **Lifecycle** — call `destroy()` to remove event listeners.
- **Render batching** — consecutive `fillRect` calls with the same color are batched into a single draw call automatically. Transparent colors (rgba) are drawn immediately to preserve alpha correctness.
- **Flush** — `renderer.flush()` commits any batched commands. Called automatically by the game loop after each frame.

## Renderer Interface

```ts
interface Renderer {
  readonly width: number;
  readonly height: number;
  clear(color: string): void;
  fillRect(x, y, width, height, color): void;
  drawImage(image, x, y, width?, height?): void;
  resize(width, height): void;
  destroy(): void;
}
```

You can implement a custom renderer (e.g., WebGL) by implementing this interface.

## Camera

```ts
import { Camera } from "@novajs-engine/core";

const camera = new Camera(0, 0, 1); // x, y, zoom
camera.viewportWidth = 800;
camera.viewportHeight = 600;
camera.setBounds(0, 0, 2000, 2000); // world bounds
const game = new Game({ renderer, camera });

// follow a target with smoothing
camera.follow(player.x, player.y, 0.1);

// rotation (radians)
camera.rotation = 0.1;
```