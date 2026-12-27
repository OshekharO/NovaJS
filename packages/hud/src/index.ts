import type { Game, Plugin, Renderer } from "@novajs-engine/core";

interface HudElement {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
  size: number;
}

export class HudPlugin implements Plugin {
  name = "@novajs-engine/hud";

  private elements = new Map<string, HudElement>();
  private rendererInstance?: Renderer;

  install(game: Game): void {
    this.rendererInstance = game.rendererInstance;

    game.events.on("update", () => {
      if (!this.rendererInstance) return;
      for (const el of this.elements.values()) {
        this.rendererInstance.drawText(
          el.text,
          el.x,
          el.y,
          el.color,
          el.size
        );
      }
    });
  }

  set(id: string, text: string, x: number, y: number, options: { color?: string; size?: number } = {}) {
    this.elements.set(id, {
      id,
      text,
      x,
      y,
      color: options.color ?? "#ffffff",
      size: options.size ?? 16,
    });
  }

  remove(id: string) {
    this.elements.delete(id);
  }

  clear() {
    this.elements.clear();
  }
}
