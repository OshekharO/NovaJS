# Getting Started

Install the core and a renderer:

```bash
npm install @novajs-engine/core @novajs-engine/renderer-canvas
```

Create your first game:

```ts
import { Game, Scene, Entity } from "@novajs-engine/core";
import { CanvasRenderer } from "@novajs-engine/renderer-canvas";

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
