import type { Game, DebugInfo } from "@novajs-engine/core";

/**
 * A lightweight on-screen debug overlay showing FPS, scene/entity/system
 * counts, and optional verbose logging. Works with or without the
 * GameOptions.debug flag.
 */
export class DebugOverlay {
  private fps = 0;
  private frames = 0;
  private last = performance.now();
  private el: HTMLDivElement | null = null;
  private game?: Game;
  private verbose = false;

  /** Create the overlay element and attach to the game. */
  attach(game: Game, verbose = false): void {
    this.game = game;
    this.verbose = verbose;
    this.el = document.createElement("div");
    this.el.style.cssText =
      "position:fixed;top:8px;left:8px;color:#0f0;font:12px monospace;background:rgba(0,0,0,.6);padding:4px 6px;border-radius:4px;z-index:9999;pointer-events:none;white-space:pre";
    document.body.appendChild(this.el);

    game.events.on("update", () => {
      this.frames++;
      const now = performance.now();
      if (now - this.last >= 1000) {
        this.fps = this.frames;
        this.frames = 0;
        this.last = now;
        if (this.el) this.el.textContent = this.buildText();
      }
    });

    if (this.verbose) {
      game.events.on("scene:change", (s) => console.log("[NovaJS]", s.constructor.name, "changed"));
    }
  }

  private buildText(): string {
    if (!this.game) return "";
    const info = this.game.getDebugInfo();
    const camera = info.camera ? ` | cam ${Math.round(info.camera.x)},${Math.round(info.camera.y)} @${info.camera.zoom}` : "";
    return `FPS: ${this.fps}\nRunning: ${info.isRunning}\nScene: ${info.sceneCount} | Entities: ${info.entityCount}\nSystems: ${info.systemCount} | Plugins: ${info.pluginCount}${camera}`;
  }

  /** One-shot render of the current debug info (e.g. to a console/log). */
  logInfo(): void {
    if (!this.game) return;
    console.log("[NovaJS] DebugInfo:", this.game.getDebugInfo());
  }

  /** Enable or disable verbose console logging. */
  setVerbose(value: boolean): void {
    this.verbose = value;
  }

  detach(): void {
    this.el?.remove();
    this.el = null;
    this.game = undefined;
  }
}

export type { DebugInfo };
