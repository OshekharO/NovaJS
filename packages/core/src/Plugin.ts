import type { Game } from "./Game.js";

/**
 * A plugin is a reusable extension that hooks into the engine lifecycle.
 *
 * Plugins receive the `Game` instance on install and can listen to
 * `game.events` or add systems. Lifecycle hooks let plugins react to
 * engine state changes.
 *
 * ```ts
 * const myPlugin: Plugin = {
 *   name: "my-plugin",
 *   install(game) {
 *     game.events.on("update", (dt) => { /* ... *\/ });
 *   },
 *   onStart(game) { /* called when Game starts a scene *\/ },
 *   onStop(game) { /* called when Game stops *\/ },
 *   onSceneChange(game) { /* called on scene change/push/pop *\/ },
 * };
 * ```
 */
export interface Plugin {
  name: string;
  install(game: Game): void;

  /** Called immediately after `install`. */
  onStart?(game: Game): void;

  /** Called when the game stops (via Game.stop). */
  onStop?(game: Game): void;

  /** Called on every scene transition (change/push/pop/start). */
  onSceneChange?(game: Game, scene: import("./Scene.js").Scene): void;
}
