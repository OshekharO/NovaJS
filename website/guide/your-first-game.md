# Your First Game

In this tutorial you'll build a tiny playable game: a square that moves with the arrow keys and collects coins. Along the way you'll meet the engine's core concepts — **Game, Scene, Entity, Component, and Input** — and learn why they're shaped the way they are.

By the end you'll have a game loop, keyboard input, collision detection, scoring, and a game-over state. Estimated time: 20 minutes.

## Prerequisites

```bash
npm install @novajs-engine/core @novajs-engine/renderer-canvas @novajs-engine/input
```

## 1. Project setup

Create a project with the CLI (see [Installation](/guide/installation)):

```bash
npm create novajs-engine@latest coin-collector
cd coin-collector
npm install
```

The scaffold already gives you a canvas, a renderer, and a starter scene. Open `src/main.ts` — that's where we'll work.

## 2. The mental model

Before writing code, three ideas:

- **Game** is the engine. It owns the renderer, runs the main loop, and emits events (`update`, `scene:change`). You create one `Game` per page.
- **Scene** is a "screen" or "level". A game has one active scene at a time; you can push/pop scenes for menus and overlays. A scene contains entities.
- **Entity** is a thing in the world: position, size, color, and an optional list of **components** that give it behavior (movement, health, AI).

Data flows one way each frame: `Game.loop` → `Scene.update(delta)` → each `Entity.update(delta)` → each component's `update(delta)`.

## 3. The player

Replace the starter scene with one that has a player square:

```ts
import { Game, Scene, Entity } from "@novajs-engine/core";
import { CanvasRenderer } from "@novajs-engine/renderer-canvas";
import { Input } from "@novajs-engine/input";

const canvas = document.querySelector<HTMLCanvasElement>("#game")!;
const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });
const game = new Game({ renderer, background: "#0f172a" });

// Input is constructed once and shared. It listens to the window.
const input = new Input();

class PlayScene extends Scene {
  private player = new Entity({ x: 380, y: 280, width: 40, height: 40, color: "#4ade80" });

  create() {
    this.add(this.player);
  }

  update(delta: number) {
    super.update(delta); // run components

    const speed = 220; // pixels per second
    if (input.isDown("arrowleft"))  this.player.x -= speed * delta;
    if (input.isDown("arrowright")) this.player.x += speed * delta;
    if (input.isDown("arrowup"))    this.player.y -= speed * delta;
    if (input.isDown("arrowdown"))  this.player.y += speed * delta;

    // Keep inside the play area.
    this.player.x = Math.max(0, Math.min(760, this.player.x));
    this.player.y = Math.max(0, Math.min(560, this.player.y));

    input.endFrame(); // clear "pressed/released" for next frame
  }
}

game.start(new PlayScene());
```

Key points:

- **`super.update(delta)`** runs components on every entity. Even if you have none yet, calling it keeps the contract consistent.
- **`input.isDown(key)`** reads the *held* state, so movement is smooth while the key is held. `input.wasPressed(key)` is for one-shot actions (jump, shoot).
- **Always multiply by `delta`** (seconds). Without it, a 144 Hz monitor moves the player twice as fast as a 60 Hz one.
- **`input.endFrame()`** clears per-frame "pressed/released" flags. Call it once at the end of `update`.

## 4. Spawning coins

Add a helper that places a coin at a random spot, and call it from `create` and whenever one is collected:

```ts
import { Entity } from "@novajs-engine/core";

function randomCoin(): Entity {
  return new Entity({
    x: 40 + Math.random() * 720,
    y: 40 + Math.random() * 520,
    width: 16,
    height: 16,
    color: "#facc15",
  });
}

class PlayScene extends Scene {
  private player = new Entity({ x: 380, y: 280, width: 40, height: 40, color: "#4ade80" });
  private coin = randomCoin();
  private score = 0;

  create() {
    this.add(this.player);
    this.add(this.coin);
  }

  // ... update() from above, plus:
  update(delta: number) {
    super.update(delta);
    // ... movement ...

    // AABB overlap = collect
    if (this.overlaps(this.player, this.coin)) {
      this.score += 1;
      this.coin = randomCoin();
      this.add(this.coin);
    }
  }

  private overlaps(a: Entity, b: Entity) {
    return a.x < b.x + b.width && a.x + a.width > b.x &&
           a.y < b.y + b.height && a.y + a.height > b.y;
  }
}
```

Why not use the physics package? For a simple overlap check, inline math is fine. Reach for `@novajs-engine/physics` when you need gravity, tilemap resolution, or many colliding bodies.

## 5. Drawing the score

Render text in `Scene.render` (after `super.render` so it's on top):

```ts
render(renderer: any) {
  super.render(renderer);
  renderer.drawText(`Score: ${this.score}`, 16, 24, "#ffffff", 18);
}
```

`drawText(text, x, y, color?, size?)` is built into every renderer. It flushes any batched rectangles first, so it's safe to mix with `fillRect`.

## 6. Game over

When the player misses too many coins, switch to a game-over scene with `game.setScene`:

```ts
class GameOverScene extends Scene {
  constructor(private score: number) { super(); }
  render(renderer: any) {
    super.render(renderer);
    renderer.drawText("Game Over", 320, 260, "#f87171", 32);
    renderer.drawText(`Final score: ${this.score}`, 330, 300, "#ffffff", 18);
    renderer.drawText("Press R to restart", 300, 340, "#94a3b8", 14);
  }
  update(delta: number) {
    super.update(delta);
    if (input.wasPressed("r")) game.start(new PlayScene());
  }
}
```

Notice `game.start(new PlayScene())` restarts the whole game; `game.setScene(...)` swaps scenes without restarting the loop. Use `start` for the very first scene and `setScene`/`pushScene`/`popScene` for in-game transitions.

## 7. What to read next

- [Entities & Components](/guide/entities-and-components) — attach reusable behavior.
- [Input Handling](/guide/input-handling) — action mapping, rebinding, gamepad.
- [Physics & Collisions](/guide/physics-and-collisions) — gravity, tilemaps.
- [Animation](/guide/audio-and-animation) — sprite sheets and state machines.
- [Particles](/guide/particles) — effects.
- [Tweening](/guide/tweening) — smooth property animation.
- [Plugins](/guide/plugins) — extend the engine.

## Common pitfalls

- **Forgetting `super.update(delta)`** — components stop running.
- **Multiplying by frames instead of seconds** — movement speed depends on refresh rate.
- **Mutating `z`/`layer` mid-frame** — the engine re-sorts automatically, but if you cache the sorted list yourself, re-fetch it.
- **Not calling `input.endFrame()`** — `wasPressed` stays true forever.