# Getting Started

NovaJS is a **code-first** 2D game engine: you write TypeScript or JavaScript, and the engine runs it in the browser. No editor, no build tool required to begin — a single `<script type="module">` is enough.

This guide gets you from zero to a running game in about five minutes.

## 1. Create a project

The fastest path is the scaffolding CLI:

```bash
npm create novajs-engine@latest my-game
cd my-game
npm install
npm run dev
```

This creates a Vite project with the core, renderer, input, and a starter scene already wired up. Open the printed URL and you'll see a moving square.

If you prefer to wire things up yourself, continue below.

## 2. Install the packages

```bash
npm install @novajs-engine/core @novajs-engine/renderer-canvas
```

`@novajs-engine/core` contains the engine (Game, Scene, Entity, input hooks, math, events). `@novajs-engine/renderer-canvas` draws to an HTML `<canvas>`.

Optional packages you can add later:

| Package | What it adds | Install |
|---|---|---|
| `@novajs-engine/input` | Keyboard, pointer, gamepad + action mapping | `npm i @novajs-engine/input` |
| `@novajs-engine/physics` | Gravity, AABB collision, tilemap resolution | `npm i @novajs-engine/physics` |
| `@novajs-engine/animation` | Sprite animation + state machine | `npm i @novajs-engine/animation` |
| `@novajs-engine/particles` | Particle emitters | `npm i @novajs-engine/particles` |
| `@novajs-engine/audio` | Sound loading & playback | `npm i @novajs-engine/audio` |
| `@novajs-engine/assets` | Image/JSON loading + texture atlases | `npm i @novajs-engine/assets` |
| `@novajs-engine/math` | Vector2, Rect helpers | `npm i @novajs-engine/math` |
| `@novajs-engine/tween` | Tweening / easing | `npm i @novajs-engine/tween` |
| `@novajs-engine/object-pool` | Object pooling for bullets, particles, etc. | `npm i @novajs-engine/object-pool` |
| `@novajs-engine/debug` | Debug overlay | `npm i @novajs-engine/debug` |

Install everything at once:

```bash
npm install @novajs-engine/core @novajs-engine/renderer-canvas @novajs-engine/input @novajs-engine/physics @novajs-engine/animation @novajs-engine/particles @novajs-engine/audio @novajs-engine/assets @novajs-engine/math @novajs-engine/tween @novajs-engine/object-pool @novajs-engine/debug
```

## 3. Add a canvas

```html
<!DOCTYPE html>
<html>
  <body>
    <canvas id="game" width="800" height="600"></canvas>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

## 4. Write your first game

```ts
import { Game, Scene, Entity } from "@novajs-engine/core";
import { CanvasRenderer } from "@novajs-engine/renderer-canvas";

// 1. Grab the canvas and create a renderer.
const canvas = document.querySelector<HTMLCanvasElement>("#game")!;
const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });

// 2. Create the game, passing the renderer and a background color.
const game = new Game({ renderer, background: "#111827" });

// 3. Define a scene. `create()` runs once when the scene starts.
class MainScene extends Scene {
  create() {
    this.add(new Entity({ x: 100, y: 100, width: 50, height: 50, color: "#4ade80" }));
  }
}

// 4. Start the game loop with that scene.
game.start(new MainScene());
```

What each piece does:

- **`CanvasRenderer`** owns the `<canvas>` and converts engine draw calls into Canvas 2D operations. It handles HiDPI scaling and resizing.
- **`Game`** runs the main loop: it calls `update(delta)` then `render()` on the active scene every frame, and caps the delta so a tab switch doesn't cause a huge jump.
- **`Scene`** is a container of entities. You subclass it to define a level, menu, or game-over screen. `create()` is the hook for setting up entities; `update(delta)` and `render(renderer)` run every frame.
- **`Entity`** is a rectangle with position, size, color, and a `z`/`layer` for draw order. Components can be attached to give it behavior.

## 5. Make it move

Entities don't move on their own. Update their position in `Scene.update`:

```ts
class MainScene extends Scene {
  private player = new Entity({ x: 100, y: 100, width: 40, height: 40, color: "#4ade80" });

  create() {
    this.add(this.player);
  }

  update(delta: number) {
    super.update(delta); // update components
    this.player.x += 120 * delta; // 120 px/sec to the right
    if (this.player.x > 760) this.player.x = 0;
  }
}
```

`delta` is the time since the last frame in **seconds**. Always multiply speeds by `delta` so movement is frame-rate independent.

## 6. Next steps

- [Your First Game](/guide/your-first-game) — a longer walkthrough with input and scoring.
- [Entities & Components](/guide/entities-and-components) — attach behavior with components.
- [Input Handling](/guide/input-handling) — keyboard, pointer, gamepad.
- [Physics & Collisions](/guide/physics-and-collisions) — gravity, AABB, tilemaps.
- [API Reference](/guide/api-reference) — full type-level documentation.

## Troubleshooting

If nothing renders, check:
- The canvas exists in the DOM before `new CanvasRenderer(...)` runs.
- You called `game.start(scene)` — without it the loop never starts.
- The browser console for `NovaJS: ...` messages (enable with `new Game({ renderer, debug: true })`).
- See [Troubleshooting](/guide/troubleshooting) for more.