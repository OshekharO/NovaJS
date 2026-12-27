import { Game, Scene, Entity } from "@novajs-engine/core";
import { CanvasRenderer } from "@novajs-engine/renderer-canvas";

const canvas = document.querySelector("canvas");

if (!canvas) {
  throw new Error("Canvas element not found");
}

const renderer = new CanvasRenderer(canvas, {
  width: 800,
  height: 600
});

const game = new Game({
  renderer,
  background: "#111827"
});

class Player extends Entity {
  speed = 250;

  keys = new Set<string>();

  constructor() {
    super({
      x: 375,
      y: 275,
      width: 50,
      height: 50,
      color: "#4ade80"
    });

    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
  }

  private onKeyDown = (event: KeyboardEvent) => {
    this.keys.add(event.key.toLowerCase());
  };

  private onKeyUp = (event: KeyboardEvent) => {
    this.keys.delete(event.key.toLowerCase());
  };

  update(delta: number): void {
    if (this.keys.has("arrowleft") || this.keys.has("a")) {
      this.x -= this.speed * delta;
    }

    if (this.keys.has("arrowright") || this.keys.has("d")) {
      this.x += this.speed * delta;
    }

    if (this.keys.has("arrowup") || this.keys.has("w")) {
      this.y -= this.speed * delta;
    }

    if (this.keys.has("arrowdown") || this.keys.has("s")) {
      this.y += this.speed * delta;
    }

    this.x = Math.max(0, Math.min(750, this.x));
    this.y = Math.max(0, Math.min(550, this.y));
  }

  destroy(): void {
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
  }
}

class MainScene extends Scene {
  create(): void {
    this.add(new Player());
  }
}

game.start(new MainScene());
