import type { Game } from "./Game.js";

export interface Plugin {
  name: string;
  install(game: Game): void;
}
