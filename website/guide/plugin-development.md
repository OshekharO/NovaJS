# Plugin Development

NovaJS supports plugins via the `Plugin` interface.

```ts
import { type Plugin, type Game } from "@novajs-engine/core";

const myPlugin: Plugin = {
  install(game: Game) {
    game.events.on("update", (delta) => {
      // custom logic
    });
  },
};

const game = new Game({ renderer, plugins: [myPlugin] });
```

## Systems

For logic that runs every frame but belongs to no single scene, register a `System` on the game. Systems update before the current scene.

```ts
import type { System } from "@novajs-engine/core";

const physicsSystem: System = {
  name: "physics",
  update(delta) {
    // integrate bodies each frame
  },
};

game.addSystem(physicsSystem);
game.removeSystem("physics");
```

## Lifecycle Hooks

Plugins can hook into engine lifecycle beyond `install`:

- `onStart(game)` — called after install.
- `onStop(game)` — called when the game stops.
- `onSceneChange(game, scene)` — called on every scene transition.

```ts
const myPlugin: Plugin = {
  name: "my-plugin",
  install(game) {
    game.addSystem({ name: "my-system", update: (dt) => { /* ... */ } });
  },
  onStart(game) {
    console.log("plugin started");
  },
  onSceneChange(game, scene) {
    console.log("scene ->", scene.constructor.name);
  },
};
```

## Errors

All engine errors extend `NovaJSError` and carry a `code`:

```ts
import { NovaJSNotFoundError, NovaJSEngineError } from "@novajs-engine/core";

try {
  game.setScene(scene);
} catch (e) {
  if (e instanceof NovaJSEngineError) {
    console.error("Engine error:", e.code, e.message);
  }
}
```

## Events

The `Game` instance exposes an `EventEmitter` (typed as `GameEvents`):

- `scene:start` — scene started
- `scene:change` — scene changed
- `scene:push` — scene pushed onto the stack
- `scene:pop` — scene popped from the stack
- `scene:stop` — scene stopped
- `update` — each frame update (with delta)

```ts
game.events.on("update", (delta) => { /* ... */ });
game.events.once("scene:start", (scene) => { /* ... */ });
```