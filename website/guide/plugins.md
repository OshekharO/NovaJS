# Plugins

Extend NovaJS with plugins. A plugin is a simple object with a `name` and an `install(game)` method.

## Official Plugins

| Plugin | Description | Version |
|--------|-------------|---------|
| `@novajs-engine/debug` | Debug overlay (fps, bounds, stats) | 1.1.0 |
| `@novajs-engine/camera-follow` | Smooth camera following for a target entity | 1.0.0 |
| `@novajs-engine/hud` | Heads-up display text overlay (score, lives, etc.) | 1.0.0 |
| `@novajs-engine/scene-fade` | Fade-in/fade-out scene transitions | 1.0.0 |

## Community Plugins

| Plugin | Author | Description | Version | Repo |
|--------|--------|-------------|---------|------|

*(No community plugins yet — submit yours via a PR.)*

## Using a Plugin

```ts
import { Game } from "@novajs-engine/core";
import { CameraFollowPlugin } from "@novajs-engine/camera-follow";

const game = new Game({
  renderer,
  plugins: [new CameraFollowPlugin({ target: player, smooth: 0.1 })],
});

game.start(scene);
```

## Creating a Plugin

```ts
import type { Game, Plugin } from "@novajs-engine/core";

const myPlugin: Plugin = {
  name: "my-plugin",
  install(game) {
    game.events.on("update", (delta) => {
      // your logic
    });
  },
};

const game = new Game({ renderer, plugins: [myPlugin] });
```

## Submitting

Official plugins go in `packages/` of this repo. Community plugins live in their own repos and are listed in the registry at [`plugins/README.md`](https://github.com/OshekharO/NovaJS/tree/main/plugins). See [CONTRIBUTING.md](https://github.com/OshekharO/NovaJS/blob/main/CONTRIBUTING.md) for full guidelines.