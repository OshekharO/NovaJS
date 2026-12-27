# NovaJS API Reference

Welcome! This guide explains the main building blocks of NovaJS. Each section includes a short description and a code example you can copy.

---

## @novajs-engine/core

### Game

The `Game` is the heart of your project. It runs the update loop and renders your scene.

```ts
const game = new Game({ renderer, background: "#111827" });
game.start(new MainScene());
```

**Methods**
- `start(scene)` - starts the game with a scene.
- `stop()` - stops the loop and destroys the scene.
- `setScene(scene)` - switches to another scene.
- `use(plugin)` - installs a plugin.
- `isRunning` - whether the game is running.
- `events` - an `EventEmitter` for lifecycle hooks (`update`, `scene:start`, etc.).

### Scene

A scene is a screen or level. It holds entities.

```ts
class MainScene extends Scene {
  create() { this.add(new Entity({ x: 100, y: 100 })); }
  update(delta: number) { super.update(delta); }
}
```

### Entity

An entity is any object in the world (player, enemy, coin).

```ts
const player = new Entity({ x: 100, y: 100, width: 32, height: 32, color: "#4ade80" });
```

You can attach components for reusable behavior.

### Component

Components add behavior to entities.

```ts
class Movement extends Component {
  update(delta: number) {
    this.entity.x += 100 * delta;
  }
}
player.addComponent(new Movement());
```

### Renderer

The `Renderer` interface lets you swap drawing backends. The core never assumes Canvas.

### EventEmitter

Listen to game events.

```ts
game.events.on("update", (delta) => { /* every frame */ });
```

---

## @novajs-engine/renderer-canvas

### CanvasRenderer

Draws to an HTML canvas.

```ts
const canvas = document.querySelector("canvas")!;
const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });
```

Supports `fillRect` and `drawImage` (for sprites).

---

## @novajs-engine/math

### Vector2

2D point/vector with helper methods.

```ts
const v = new Vector2(3, 4);
console.log(v.length()); // 5
const n = v.normalize();
```

### Rect

Rectangle with collision helpers.

```ts
const r = new Rect(0, 0, 10, 10);
r.contains(5, 5); // true
r.intersects(otherRect); // boolean
```

---

## @novajs-engine/input

### Input

Handles keyboard and pointer.

```ts
const input = new Input();
if (input.isDown("a")) player.x -= speed * delta;
if (input.wasPressed("space")) jump();
input.endFrame(); // call at end of update
```

---

## @novajs-engine/assets

### Assets

Load and cache images and JSON.

```ts
const assets = new Assets();
const img = await assets.loadImage("player.png");
```

---

## @novajs-engine/physics

### Physics

Simple gravity and AABB collision.

```ts
const physics = new Physics();
physics.update(body, delta);
physics.resolveCollision(a, b);
```

---

## @novajs-engine/animation

### SpriteAnimation

Animate sprite frames.

```ts
const anim = new SpriteAnimation(frames, 0.1, true);
anim.update(delta);
renderer.drawImage(sheet, anim.currentFrame.x, anim.currentFrame.y, ...);
```

---

## @novajs-engine/audio

### AudioPlayer

Play sound effects.

```ts
const audio = new AudioPlayer();
await audio.load("jump", "jump.wav");
audio.play("jump");
```

---

## @novajs-engine/debug

### DebugOverlay

Shows FPS on screen.

```ts
const debug = new DebugOverlay();
debug.attach(game);
```

---

Happy building! Start with the hello-world example and grow from there.
