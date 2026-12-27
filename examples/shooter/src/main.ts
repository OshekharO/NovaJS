import { Game, Scene, Entity } from "@novajs/core";
import { CanvasRenderer } from "@novajs/renderer-canvas";
import { Input } from "@novajs/input";

const canvas = document.querySelector("canvas") as HTMLCanvasElement;
const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });
const game = new Game({ renderer, background: "#0f172a" });
const input = new Input();

class Bullet extends Entity {
  vy = -400;
  update(delta: number) { this.y += this.vy * delta; }
}

class Player extends Entity {
  constructor() { super({ x: 384, y: 520, width: 32, height: 32, color: "#38bdf8" }); }
  update(delta: number) {
    if (input.isDown("a") || input.isDown("arrowleft")) this.x -= 300 * delta;
    if (input.isDown("d") || input.isDown("arrowright")) this.x += 300 * delta;
    this.x = Math.max(0, Math.min(768, this.x));
    input.endFrame();
  }
}

class MainScene extends Scene {
  player = new Player();
  bullets: Bullet[] = [];
  timer = 0;
  create() { this.add(this.player); }
  update(delta: number) {
    super.update(delta);
    this.timer += delta;
    if (this.timer > 0.3) { this.timer = 0; const b = new Bullet(); b.x = this.player.x + 12; b.y = this.player.y; this.bullets.push(b); this.add(b); }
    this.bullets = this.bullets.filter(b => { if (b.y < -20) { this.remove(b); return false; } return true; });
  }
}

game.start(new MainScene());
