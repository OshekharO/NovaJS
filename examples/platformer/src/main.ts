import { Game, Scene, Entity } from "@novajs-engine/core";
import { CanvasRenderer } from "@novajs-engine/renderer-canvas";
import { Input } from "@novajs-engine/input";

const canvas = document.querySelector("canvas") as HTMLCanvasElement;
const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });
const game = new Game({ renderer, background: "#1e293b" });
const input = new Input();

const platforms = [
  { x: 0, y: 560, w: 800, h: 40, color: "#334155" },
  { x: 120, y: 470, w: 140, h: 20, color: "#475569" },
  { x: 320, y: 400, w: 140, h: 20, color: "#475569" },
  { x: 520, y: 330, w: 140, h: 20, color: "#475569" },
];

class Player extends Entity {
  vx = 0; vy = 0; onGround = false;
  constructor() { super({ x: 100, y: 100, width: 32, height: 32, color: "#4ade80" }); }
  update(delta: number): void {
    const speed = 200;
    this.vx = 0;
    if (input.isDown("a") || input.isDown("arrowleft")) this.vx = -speed;
    if (input.isDown("d") || input.isDown("arrowright")) this.vx = speed;
    if ((input.isDown("w") || input.isDown("arrowup") || input.isDown(" ")) && this.onGround) {
      this.vy = -420; this.onGround = false;
    }
    this.vy += 980 * delta;
    this.x += this.vx * delta;
    // horizontal collision
    for (const p of platforms) {
      if (this.x < p.x + p.w && this.x + this.width > p.x && this.y < p.y + p.h && this.y + this.height > p.y) {
        if (this.vx > 0) this.x = p.x - this.width;
        else if (this.vx < 0) this.x = p.x + p.w;
        this.vx = 0;
      }
    }
    this.y += this.vy * delta;
    this.onGround = false;
    for (const p of platforms) {
      if (this.x < p.x + p.w && this.x + this.width > p.x && this.y < p.y + p.h && this.y + this.height > p.y) {
        if (this.vy > 0) { this.y = p.y - this.height; this.onGround = true; }
        else if (this.vy < 0) { this.y = p.y + p.h; }
        this.vy = 0;
      }
    }
    this.x = Math.max(0, Math.min(768, this.x));
    if (this.y > 620) { this.x = 60; this.y = 100; this.vx = 0; this.vy = 0; }
    input.endFrame();
  }
}

class MainScene extends Scene {
  player = new Player();
  create() { this.add(this.player); }
  render(r: any): void {
    for (const p of platforms) r.fillRect(p.x, p.y, p.w, p.h, p.color);
    super.render(r);
  }
}

game.start(new MainScene());