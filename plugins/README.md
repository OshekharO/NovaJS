# NovaJS Plugin Registry

This directory lists official and community-contributed plugins for NovaJS.

## Official Plugins

| Plugin | Description | Version |
|--------|-------------|---------|
| `@novajs-engine/debug` | Debug overlay (fps, entity/system counts, camera, `getDebugInfo()`, verbose logging, `setVerbose`/`logInfo`) | 1.2.1 |
| `@novajs-engine/camera-follow` | Smooth camera following for a target entity | 1.0.0 |
| `@novajs-engine/hud` | Heads-up display text overlay (score, lives, etc.) | 1.0.0 |
| `@novajs-engine/scene-fade` | Fade-in/fade-out scene transitions | 1.0.0 |

## Community Plugins

| Plugin | Author | Description | Version | Repo |
|--------|--------|-------------|---------|------|

*(No community plugins yet — see CONTRIBUTING.md to submit one.)*

**Community plugins live in their own repositories**, not in this monorepo. Only official plugins are published under `@novajs-engine/*` from `packages/`. The registry documents both.

## Plugin Structure

A NovaJS plugin is a simple object with a `name` and an `install(game)` method:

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

Plugins can also be classes that implement the `Plugin` interface. Plugins support lifecycle hooks (`onStart`, `onStop`, `onSceneChange`) and can register `System`s that run every frame before scenes.

## Plugin Lifecycle

A plugin can implement optional hooks alongside `install`:

- `onStart(game)` — after install
- `onStop(game)` — when the game stops
- `onSceneChange(game, scene)` — on every scene transition

```ts
const myPlugin: Plugin = {
  name: "my-plugin",
  install(game) {
    game.addSystem({ name: "my-system", update: (dt) => { /* per-frame logic */ } });
  },
  onSceneChange(game, scene) {
    console.log("scene ->", scene.constructor.name);
  },
};
```

## Using a Plugin

```ts
import { CameraFollowPlugin } from "@novajs-engine/camera-follow";

const game = new Game({
  renderer,
  plugins: [new CameraFollowPlugin({ target: player, smooth: 0.1 })],
});
```

## Submitting a Plugin

**Official plugin** (core team): add your package under `packages/`, add an entry to the official table above, and open a PR.

**Community plugin**: publish to npm under your own org/name, then add an entry to the community table above with a link to your repo and open a PR.

See [CONTRIBUTING.md](https://github.com/OshekharO/NovaJS/blob/main/CONTRIBUTING.md) for full guidelines.