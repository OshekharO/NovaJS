import type { Game, Plugin } from "@novajs-engine/core";

type FadeState = "idle" | "fading-out" | "fading-in";

export class SceneFadePlugin implements Plugin {
  name = "@novajs-engine/scene-fade";

  private game?: Game;
  private alpha = 0;
  private state: FadeState = "idle";
  private duration = 0.3;
  private elapsed = 0;
  private nextScene?: () => void;
  private color = "#000000";

  install(game: Game): void {
    this.game = game;

    game.events.on("update", (delta) => this.update(delta));
  }

  fade(toScene: () => void, options: { duration?: number; color?: string } = {}) {
    if (this.state !== "idle") return;
    this.nextScene = toScene;
    this.duration = options.duration ?? 0.3;
    this.color = options.color ?? "#000000";
    this.state = "fading-out";
    this.elapsed = 0;
  }

  private update(delta: number) {
    if (!this.game || !this.game.rendererInstance) return;

    if (this.state === "fading-out") {
      this.elapsed += delta;
      this.alpha = Math.min(this.elapsed / this.duration, 1);
      if (this.alpha >= 1) {
        if (this.nextScene) this.nextScene();
        this.state = "fading-in";
        this.elapsed = 0;
      }
    } else if (this.state === "fading-in") {
      this.elapsed += delta;
      this.alpha = Math.max(1 - this.elapsed / this.duration, 0);
      if (this.alpha <= 0) {
        this.state = "idle";
      }
    }

    if (this.alpha > 0) {
      const r = this.game.rendererInstance;
      const c = parseInt(this.color.slice(1, 3), 16);
      const g = parseInt(this.color.slice(3, 5), 16);
      const b = parseInt(this.color.slice(5, 7), 16);
      r.fillRect(
        0,
        0,
        r.width,
        r.height,
        `rgba(${c},${g},${b},${this.alpha})`
      );
    }
  }
}
