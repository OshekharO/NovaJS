# NovaJS — LLM Guide

> This document is written for LLMs/agents. It describes how to build games with NovaJS: the mental model, the public API, common patterns, and pitfalls. Prefer it over guessing.

## 1. Mental model

- **Game** runs the main loop (update → render) and owns the renderer, camera, plugins, systems, and event bus.
- **Scene** is a screen/level. One active scene at a time. Scenes hold **Entity** objects. Lifecycle hooks: `create()`, `onEnter()`, `onExit()`, `update(delta)`, `render(renderer)`, `destroy()`.
- **Entity** is a rectangle (x, y, width, height, color, z, layer) with optional **Components** (behavior). Components have `onAttach`, `update(delta)`, `onDestroy`, `enabled`.
- **Renderer** is an interface (`clear`, `fillRect`, `drawImage`, `drawText`, `flush`, `resize`, `destroy`). `CanvasRenderer` is the default implementation.
- **Input** is polled: `isDown(key)`, `wasPressed(key)`, `wasReleased(key)`, `pointerPosition`, `pointerDown`. Call `input.endFrame()` at the end of `update`.
- **delta** is in seconds. Always multiply speeds by `delta`.

Data flow per frame: `Game.loop` → systems → `currentScene.update(delta)` → entities → components → `events.emit("update")` → clear → `currentScene.render` → entities → `flush`.

## 2. Packages

Import from `@novajs-engine/*`. Core + renderer-canvas are the only required ones.

| Package | Key exports |
|---|---|
| `core` | `Game`, `Scene`, `Entity`, `Component`, `Renderer`, `Camera`, `Tilemap`, `EventEmitter`, `System`, errors |
| `renderer-canvas` | `CanvasRenderer` |
| `math` | `Vector2`, `Rect` |
| `input` | `Input`, `GamepadInput`, `ActionMap`, `RebindHelper` |
| `assets` | `Assets`, `TextureAtlas` |
| `physics` | `Physics`, `aabbOverlap`, `resolveTilemap` |
| `animation` | `SpriteAnimation`, `Animator`, `Frame` |
| `audio` | `AudioPlayer` |
| `particles` | `ParticleSystem`, `Particle` |
| `tween` | `Tween`, `TweenManager`, `Easing` |
| `object-pool` | `ObjectPool` |
| `debug` | `DebugOverlay` |

## 3. Minimal game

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
  update(delta: number) {
    super.update(delta);
  }
}

game.start(new MainScene());
```

## 4. Common patterns

### Movement
```ts
update(delta: number) {
  super.update(delta);
  if (input.isDown("arrowleft")) this.player.x -= 200 * delta;
  if (input.isDown("arrowright")) this.player.x += 200 * delta;
  input.endFrame();
}
```

### Components
```ts
class Mover extends Component {
  update(delta: number) {
    this.entity.x += 100 * delta;
  }
}
const e = new Entity({ x: 0, y: 0 });
e.addComponent(new Mover());
```

### Scenes & transitions
- `game.start(scene)` — first scene (starts loop).
- `game.setScene(scene)` — replace current (destroys old + stack).
- `game.pushScene(scene)` / `game.popScene()` — overlay stack.
- `game.addPersistent(entity)` — survives scene changes.

### Systems (cross-cutting logic)
```ts
game.addSystem({ name: "physics", update: (delta) => { /* ... */ } });
```

### Events
```ts
game.events.on("update", (delta) => { ... });
game.events.on("scene:change", (scene) => { ... });
```

### Plugins
```ts
const plugin: Plugin = { name: "x", install(game) { game.addSystem({...}); } };
game.use(plugin);
```

### Camera
```ts
const cam = new Camera(0, 0, 1);
game.camera = cam;
cam.follow(player.x, player.y, 0.1);
cam.setBounds(0, 0, 2000, 2000);
```

### Tilemap collision
```ts
import { Physics } from "@novajs-engine/physics";
const physics = new Physics();
physics.update(body, delta);
physics.resolveTilemap(body, tilemap);
```

### Tween
```ts
const t = new Tween({ from: { x: 0 }, to: { x: 100 }, duration: 1, easing: Easing.easeOut, onUpdate: (o) => (e.x = o.x) });
// in update: tweenManager.add(t); tweenManager.update(delta);
```

### Object pool
```ts
const pool = new ObjectPool<Bullet>({ factory: () => new Bullet(), reset: (b) => b.reset(), maxSize: 64 });
const b = pool.acquire();
pool.release(b);
```

## 5. Conventions & pitfalls

- **Always call `super.update(delta)`** in Scene/Entity subclasses, or components won't run.
- **Multiply by `delta`** for frame-rate independence.
- **Call `input.endFrame()`** once per frame, or `wasPressed` stays true.
- **`z`/`layer` changes are detected** — the engine re-sorts entities automatically.
- **`setScene` destroys the stack** — don't rely on popped scenes surviving.
- **`stop()` destroys the scene** — re-`start()` is required to run again.
- **Errors are typed** — `NovaJSEngineError`, `NovaJSNotFoundError`, `NovaJSInvalidStateError` with `code` and `cause`.
- **Renderer interface is the contract** — depend on `Renderer`, not `CanvasRenderer`.
- **No `window` in SSR** — guard `window`/`document` access in constructors (the engine does this for renderers).

## 6. Build / test commands

```bash
pnpm install
pnpm -r build
pnpm -r test
```

Tests use Vitest. Packages without tests: renderer-canvas, assets, audio, camera-follow, hud, scene-fade, object-pool, tween (tween has tests).

## 7. Further reading

- `website/guide/` — full guides (getting-started, your-first-game, entities, input, physics, animation, particles, tweening, object-pooling, plugins, troubleshooting).
- `website/guide/api-reference.md` — type-level API docs.
- `README.md`, `CONTRIBUTING.md`, `MAINTENANCE.md`.