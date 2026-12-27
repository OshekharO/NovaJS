import { Game, Scene, Entity, Camera } from "@novajs-engine/core";
import { CanvasRenderer } from "@novajs-engine/renderer-canvas";
import { Input } from "@novajs-engine/input";
import { ParticleSystem } from "@novajs-engine/particles";

const canvas = document.querySelector("canvas") as HTMLCanvasElement;
const renderer = new CanvasRenderer(canvas, { width: 800, height: 600 });
const camera = new Camera(0, 0, 1);
const game = new Game({ renderer, background: "#0f172a", camera });
const input = new Input();
const particles = new ParticleSystem();

let totalScore = 0;

// ---------- Menu Scene ----------
class MenuScene extends Scene {
  create() {}
  update(delta: number): void {
    particles.update(delta);
    if (input.wasPressed(" ") || input.wasPressed("enter")) {
      game.setScene(new LevelScene(1));
    }
    input.endFrame();
  }
  render(r: any): void {
    r.fillRect(0, 0, 800, 600, "#0f172a");
    r.drawText("NOVAJS DEMO", 280, 220, "#4ade80", 48);
    r.drawText("Press SPACE to start", 290, 320, "#94a3b8", 20);
    particles.render(r);
  }
}

// ---------- Level Scene ----------
class LevelScene extends Scene {
  level: number;
  player: any;
  platforms: any[];
  coins: any[];
  goal: { x: number; y: number; w: number; h: number };
  enemies: any[];
  score = 0;
  lives = 3;
  alive = true;
  constructor(level: number) {
    super();
    this.level = level;
    this.platforms = level === 1
      ? [{ x: 0, y: 560, w: 800, h: 40, color: "#334155" }, { x: 150, y: 470, w: 120, h: 16, color: "#475569" }, { x: 330, y: 400, w: 120, h: 16, color: "#475569" }, { x: 520, y: 330, w: 120, h: 16, color: "#475569" }]
      : [{ x: 0, y: 560, w: 800, h: 40, color: "#334155" }, { x: 100, y: 490, w: 100, h: 16, color: "#475569" }, { x: 260, y: 420, w: 100, h: 16, color: "#475569" }, { x: 420, y: 350, w: 100, h: 16, color: "#475569" }, { x: 580, y: 280, w: 100, h: 16, color: "#475569" }, { x: 720, y: 210, w: 80, h: 16, color: "#475569" }];
    this.coins = level === 1
      ? [{ x: 200, y: 440, taken: false }, { x: 390, y: 370, taken: false }, { x: 580, y: 300, taken: false }]
      : [{ x: 140, y: 460, taken: false }, { x: 300, y: 390, taken: false }, { x: 460, y: 320, taken: false }, { x: 620, y: 250, taken: false }, { x: 750, y: 180, taken: false }];
    this.enemies = level === 1
      ? [{ x: 350, y: 376, w: 24, h: 24, vx: 60, minX: 330, maxX: 450, alive: true }]
      : [{ x: 280, y: 396, w: 24, h: 24, vx: 80, minX: 260, maxX: 360, alive: true }, { x: 600, y: 256, w: 24, h: 24, vx: -70, minX: 580, maxX: 680, alive: true }];
    this.goal = level === 1 ? { x: 760, y: 300, w: 24, h: 40 } : { x: 760, y: 170, w: 24, h: 40 };
    this.player = { x: 60, y: 528, vx: 0, vy: 0, w: 28, h: 32, color: "#4ade80", onGround: false };
  }
  create() { this.add(new Entity({ x: 0, y: 0 })); }
  update(delta: number): void {
    if (!this.alive) { input.endFrame(); return; }
    const p = this.player;
    const speed = 220;
    p.vx = 0;
    if (input.isDown("a") || input.isDown("arrowleft")) p.vx = -speed;
    if (input.isDown("d") || input.isDown("arrowright")) p.vx = speed;
    if ((input.isDown("w") || input.isDown("arrowup") || input.isDown(" ")) && p.onGround) { p.vy = -460; p.onGround = false; }
    p.vy += 1000 * delta;
    p.x += p.vx * delta;
    for (const pl of this.platforms) {
      if (p.x < pl.x + pl.w && p.x + p.w > pl.x && p.y < pl.y + pl.h && p.y + p.h > pl.y) {
        if (p.vx > 0) p.x = pl.x - p.w; else if (p.vx < 0) p.x = pl.x + pl.w;
        p.vx = 0;
      }
    }
    p.y += p.vy * delta;
    p.onGround = false;
    for (const pl of this.platforms) {
      if (p.x < pl.x + pl.w && p.x + p.w > pl.x && p.y < pl.y + pl.h && p.y + p.h > pl.y) {
        if (p.vy > 0) { p.y = pl.y - p.h; p.onGround = true; } else if (p.vy < 0) { p.y = pl.y + pl.h; }
        p.vy = 0;
      }
    }
    p.x = Math.max(0, Math.min(772, p.x));
    if (p.y > 650) { this.die(); return; }
    for (const c of this.coins) {
      if (c.taken) continue;
      const cx = p.x + p.w / 2, cy = p.y + p.h / 2;
      if (Math.hypot(cx - c.x, cy - c.y) < 16) { c.taken = true; this.score += 10; particles.emit({ x: c.x, y: c.y, burst: 8, color: "#fbbf24", speed: 120, life: 0.4, size: 3 }, 0); }
    }
    for (const e of this.enemies) {
      if (!e.alive) continue;
      e.x += e.vx * delta;
      if (e.x < e.minX || e.x > e.maxX) e.vx = -e.vx;
      if (p.x < e.x + e.w && p.x + p.w > e.x && p.y < e.y + e.h && p.y + p.h > e.y) {
        if (p.vy > 0 && p.y + p.h - e.y < 12) { e.alive = false; p.vy = -300; particles.emit({ x: e.x + e.w/2, y: e.y + e.h/2, burst: 12, color: "#ef4444", speed: 150, life: 0.5 }, 0); }
        else { this.die(); }
      }
    }
    if (p.x < this.goal.x + this.goal.w && p.x + p.w > this.goal.x && p.y < this.goal.y + this.goal.h && p.y + p.h > this.goal.y) {
      totalScore += this.score;
      game.setScene(this.level === 1 ? new LevelScene(2) : new WinScene());
    }
    camera.x = Math.max(0, this.player.x - 400);
    particles.update(delta);
    input.endFrame();
  }
  die(): void {
    if (!this.alive) return;
    this.alive = false;
    particles.emit({ x: this.player.x + this.player.w/2, y: this.player.y + this.player.h/2, burst: 20, color: "#4ade80", speed: 200, life: 0.6 }, 0);
    this.lives--;
    if (this.lives <= 0) { setTimeout(() => game.setScene(new GameOverScene(this.score + totalScore)), 1200); }
    else { setTimeout(() => { this.player.x = 60; this.player.y = 528; this.player.vx = 0; this.player.vy = 0; this.alive = true; }, 1200); }
  }
  render(r: any): void {
    for (const pl of this.platforms) r.fillRect(pl.x, pl.y, pl.w, pl.h, pl.color);
    for (const c of this.coins) if (!c.taken) r.fillRect(c.x - 6, c.y - 6, 12, 12, "#fbbf24");
    for (const e of this.enemies) if (e.alive) r.fillRect(e.x, e.y, e.w, e.h, "#ef4444");
    r.fillRect(this.goal.x, this.goal.y, this.goal.w, this.goal.h, "#22c55e");
    if (this.alive) r.fillRect(this.player.x, this.player.y, this.player.w, this.player.h, this.player.color);
    particles.render(r);
    r.drawText(`Level ${this.level}`, 10, 24, "#fff", 18);
    r.drawText(`Score: ${this.score}`, 10, 48, "#fbbf24", 16);
    r.drawText(`Lives: ${this.lives}`, 10, 68, "#4ade80", 16);
  }
}

// ---------- Win Scene ----------
class WinScene extends Scene {
  create() {}
  update(delta: number): void {
    particles.update(delta);
    if (input.wasPressed(" ") || input.wasPressed("enter")) { totalScore = 0; game.setScene(new MenuScene()); }
    input.endFrame();
  }
  render(r: any): void {
    r.fillRect(0, 0, 800, 600, "#0f172a");
    r.drawText("YOU WIN!", 300, 240, "#22c55e", 48);
    r.drawText(`Total Score: ${totalScore}`, 300, 320, "#fbbf24", 24);
    r.drawText("Press SPACE to return to menu", 250, 400, "#94a3b8", 18);
    particles.render(r);
  }
}

// ---------- Game Over Scene ----------
class GameOverScene extends Scene {
  score: number;
  constructor(score: number) { super(); this.score = score; }
  create() {}
  update(delta: number): void {
    if (input.wasPressed(" ") || input.wasPressed("enter")) { totalScore = 0; game.setScene(new MenuScene()); }
    input.endFrame();
  }
  render(r: any): void {
    r.fillRect(0, 0, 800, 600, "#0f172a");
    r.drawText("GAME OVER", 280, 240, "#ef4444", 48);
    r.drawText(`Score: ${this.score}`, 320, 320, "#fbbf24", 24);
    r.drawText("Press SPACE to return to menu", 250, 400, "#94a3b8", 18);
  }
}

game.start(new MenuScene());
