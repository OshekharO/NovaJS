import type { Game } from "@novajs-engine/core";

export class DebugOverlay {
  private fps = 0;
  private frames = 0;
  private last = performance.now();
  private el: HTMLDivElement | null = null;

  attach(game: Game) {
    this.el = document.createElement("div");
    this.el.style.cssText = "position:fixed;top:8px;left:8px;color:#0f0;font:12px monospace;background:rgba(0,0,0,.6);padding:4px 6px;border-radius:4px;z-index:9999;pointer-events:none";
    document.body.appendChild(this.el);

    game.events.on("update", () => {
      this.frames++;
      const now = performance.now();
      if (now - this.last >= 1000) {
        this.fps = this.frames;
        this.frames = 0;
        this.last = now;
        if (this.el) this.el.textContent = `FPS: ${this.fps} | running: ${game.isRunning}`;
      }
    });
  }

  detach() {
    this.el?.remove();
    this.el = null;
  }
}
