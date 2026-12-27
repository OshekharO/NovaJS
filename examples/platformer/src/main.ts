import { Game, Scene, Entity } from "@novajs-engine/core";
import { CanvasRenderer } from "@novajs-engine/renderer-canvas";
import { Input } from "@novajs-engine/input";

const canvas = document.querySelector("canvas") as HTMLCanvasElement;
const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });
const game = new Game({ renderer, background: "#1e293b" });
const input = new Input();

class Player extends Entity {
  vx = 0;
  vy = 0;
  onGround = false;
  constructor() {
    super({ x: 100, y: 100, width: 32, height: 32, color: "#4ade80" });
  }
  update(delta: number): void {
    const speed = 200;
    this.vx = 0;
    if (input.isDown("a") || input.isDown("arrowleft")) this.vx = -speed;
    if (input.isDown("d") || input.isDown("arrowright")) this.vx = speed;
    if ((input.isDown("w") || input.isDown("arrowup") || input.isDown(" ")) && this.onGround) {
      this.vy = -400;
      this.onGround = false;
    }
    this.vy += 980 * delta;
    this.x += this.vx * delta;
    this.y += this.vy * delta;
    if (this.y >= 500) { this.y = 500; this.vy = 0; this.onGround = true; }
    this.x = Math.max(0, Math.min(768, this.x));
    input.endFrame();
  }
}

class MainScene extends Scene {
  player = new Player();
  create() { this.add(this.player); }
}

game.start(new MainScene());
