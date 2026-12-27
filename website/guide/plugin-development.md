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

## Events

The `Game` instance exposes an `EventEmitter`:

- `scene:start` — scene started
- `scene:change` — scene changed
- `scene:stop` — scene stopped
- `update` — each frame update

```ts
game.events.on("update", (delta) => { /* ... */ });
game.events.once("scene:start", (scene) => { /* ... */ });
```