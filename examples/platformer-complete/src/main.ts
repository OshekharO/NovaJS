import { Game, Scene, Entity, Camera } from "@novajs-engine/core";
import { CanvasRenderer } from "@novajs-engine/renderer-canvas";
import { Input } from "@novajs-engine/input";
import { ParticleSystem } from "@novajs-engine/particles";

const canvas = document.querySelector("canvas") as HTMLCanvasElement;
const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });
const camera = new Camera(0, 0, 1);
const game = new Game({ renderer, background: "#1e293b", camera });
const input = new Input();
const particles = new ParticleSystem();

// --- Level data ---
const GROUND_Y = 560;
const platforms = [
  { x: 0, y: GROUND_Y, w: 800, h: 40, color: "#334155" },
  { x: 150, y: 470, w: 120, h: 16, color: "#475569" },
  { x: 330, y: 400, w: 120, h: 16, color: "#475569" },
  { x: 520, y: 330, w: 120, h: 16, color: "#475569" },
  { x: 700, y: 260, w: 100, h: 16, color: "#475569" },
];

interface Coin { x: number; y: number; taken: boolean; }
const coins: Coin[] = [
  { x: 200, y: 440, taken: false },
  { x: 390, y: 370, taken: false },
  { x: 580, y: 300, taken: false },
  { x: 740, y: 230, taken: false },
];

interface Enemy { x: number; y: number; w: number; h: number; vx: number; minX: number; maxX: number; alive: boolean; }
const enemies: Enemy[] = [
  { x: 350, y: 376, w: 24, h: 24, vx: 60, minX: 330, maxX: 450, alive: true },
  { x: 540, y: 306, w: 24, h: 24, vx: -50, minX: 520, maxX: 640, alive: true },
];

const goal = { x: 760, y: 220, w: 24, h: 40 };

// --- Player ---
class Player {
  x = 60; y = GROUND_Y - 32; vx = 0; vy = 0; onGround = false;
  w = 28; h = 32; color = "#4ade80"; alive = true; score = 0; lives = 3;
  update(delta: number): void {
    if (!this.alive) return;
    const speed = 220;
    this.vx = 0;
    if (input.isDown("a") || input.isDown("arrowleft")) this.vx = -speed;
    if (input.isDown("d") || input.isDown("arrowright")) this.vx = speed;
    if ((input.isDown("w") || input.isDown("arrowup") || input.isDown(" ")) && this.onGround) {
      this.vy = -460; this.onGround = false;
    }
    this.vy += 1000 * delta;
    // horizontal move + collision
    this.x += this.vx * delta;
    for (const p of platforms) {
      if (this.x < p.x + p.w && this.x + this.w > p.x && this.y < p.y + p.h && this.y + this.h > p.y) {
        if (this.vx > 0) this.x = p.x - this.w;
        else if (this.vx < 0) this.x = p.x + p.w;
        this.vx = 0;
      }
    }
    // vertical move + collision
    this.y += this.vy * delta;
    this.onGround = false;
    for (const p of platforms) {
      if (this.x < p.x + p.w && this.x + this.w > p.x && this.y < p.y + p.h && this.y + this.h > p.y) {
        if (this.vy > 0) { this.y = p.y - this.h; this.onGround = true; }
        else if (this.vy < 0) { this.y = p.y + p.h; }
        this.vy = 0;
      }
    }
    this.x = Math.max(0, Math.min(772, this.x));
    if (this.y > 650) { this.die(); return; }
    // coins
    for (const c of coins) {
      if (c.taken) continue;
      const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
      if (Math.hypot(cx - c.x, cy - c.y) < 16) {
        c.taken = true; this.score += 10;
        particles.emit({ x: c.x, y: c.y, burst: 8, color: "#fbbf24", speed: 120, life: 0.4, size: 3 }, 0);
      }
    }
    // enemies
    for (const e of enemies) {
      if (!e.alive) continue;
      if (this.x < e.x + e.w && this.x + this.w > e.x && this.y < e.y + e.h && this.y + this.h > e.y) {
        // stomp?
        if (this.vy > 0 && this.y + this.h - e.y < 12) {
          e.alive = false; this.vy = -300;
          particles.emit({ x: e.x + e.w/2, y: e.y + e.h/2, burst: 12, color: "#ef4444", speed: 150, life: 0.5 }, 0);
        } else {
          this.die();
        }
      }
    }
    // goal
    if (this.x < goal.x + goal.w && this.x + this.w > goal.x && this.y < goal.y + goal.h && this.y + this.h > goal.y) {
      this.win();
    }
    input.endFrame();
  }
  die(): void {
    if (!this.alive) return;
    this.alive = false;
    particles.emit({ x: this.x + this.w/2, y: this.y + this.h/2, burst: 20, color: "#4ade80", speed: 200, life: 0.6 }, 0);
    this.lives--;
    setTimeout(() => { this.reset(); }, 1200);
  }
  win(): void {
    this.alive = false;
    particles.emit({ x: goal.x, y: goal.y, burst: 40, color: "#22c55e", speed: 250, life: 1, size: 5 }, 0);
  }
  reset(): void {
    this.x = 60; this.y = GROUND_Y - 32; this.vx = 0; this.vy = 0; this.alive = true;
  }
}

// --- Scene ---
class MainScene extends Scene {
  player = new Player();
  create() { this.add(new Entity({ x: 0, y: 0 })); }
  update(delta: number): void {
    this.player.update(delta);
    // enemies
    for (const e of enemies) {
      if (!e.alive) continue;
      e.x += e.vx * delta;
      if (e.x < e.minX || e.x > e.maxX) e.vx = -e.vx;
    }
    particles.update(delta);
    // camera follow
    camera.x = Math.max(0, Math.min(0, this.player.x - 400));
    camera.y = 0;
    input.endFrame();
  }
  render(r: any): void {
    // platforms
    for (const p of platforms) r.fillRect(p.x, p.y, p.w, p.h, p.color);
    // coins
    for (const c of coins) if (!c.taken) r.fillRect(c.x - 6, c.y - 6, 12, 12, "#fbbf24");
    // enemies
    for (const e of enemies) if (e.alive) r.fillRect(e.x, e.y, e.w, e.h, "#ef4444");
    // goal
    r.fillRect(goal.x, goal.y, goal.w, goal.h, "#22c55e");
    // player
    if (this.player.alive) r.fillRect(this.player.x, this.player.y, this.player.w, this.player.h, this.player.color);
    // particles
    particles.render(r);
    // HUD: score and lives
    r.drawText(`Score: ${this.player.score}`, 10, 24, "#ffffff", 16);
    r.drawText(`Lives: ${this.player.lives}`, 10, 44, "#4ade80", 16);
    if (!this.player.alive && this.player.lives <= 0) r.drawText("GAME OVER", 340, 280, "#ef4444", 32);
    if (this.player.alive === false && this.player.score >= 40) r.drawText("YOU WIN!", 340, 280, "#22c55e", 32);
  }
}

game.start(new MainScene());
