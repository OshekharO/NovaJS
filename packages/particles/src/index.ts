import { Vector2 } from "@novajs-engine/math";

function parseColor(c: string): { r: number; g: number; b: number } {
  const m = c.replace("#", "");
  if (m.length === 3) {
    return { r: parseInt(m[0] + m[0], 16), g: parseInt(m[1] + m[1], 16), b: parseInt(m[2] + m[2], 16) };
  }
  return { r: parseInt(m.slice(0, 2), 16), g: parseInt(m.slice(2, 4), 16), b: parseInt(m.slice(4, 6), 16) };
}

function lerpColor(a: string, b: string, t: number): string {
  const ca = parseColor(a), cb = parseColor(b);
  const r = Math.round(ca.r + (cb.r - ca.r) * t);
  const g = Math.round(ca.g + (cb.g - ca.g) * t);
  const bl = Math.round(ca.b + (cb.b - ca.b) * t);
  return `rgb(${r},${g},${bl})`;
}

export interface ParticleOptions {
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  life?: number;
  size?: number;
  endSize?: number;
  color?: string;
  endColor?: string;
  gravity?: number;
  fade?: boolean;
}

export class Particle {
  position: Vector2;
  velocity: Vector2;
  life: number;
  maxLife: number;
  size: number;
  startSize: number;
  endSize: number;
  color: string;
  startColor: string;
  endColor: string;
  gravity: number;
  fade: boolean;
  alpha = 1;

  constructor(opts: ParticleOptions = {}) {
    this.position = new Vector2(opts.x ?? 0, opts.y ?? 0);
    this.velocity = new Vector2(opts.vx ?? 0, opts.vy ?? 0);
    this.life = opts.life ?? 1;
    this.maxLife = this.life;
    this.startSize = opts.size ?? 4;
    this.endSize = opts.endSize ?? this.startSize;
    this.size = this.startSize;
    this.startColor = opts.color ?? "#ffffff";
    this.endColor = opts.endColor ?? this.startColor;
    this.color = this.startColor;
    this.gravity = opts.gravity ?? 0;
    this.fade = opts.fade ?? true;
  }

  update(delta: number): boolean {
    this.velocity.y += this.gravity * delta;
    this.position = this.position.add(this.velocity.scale(delta));
    this.life -= delta;
    const t = 1 - Math.max(0, this.life / this.maxLife);
    this.size = this.startSize + (this.endSize - this.startSize) * t;
    this.color = lerpColor(this.startColor, this.endColor, t);
    if (this.fade) {
      this.alpha = Math.max(0, this.life / this.maxLife);
    }
    return this.life > 0;
  }
}

export interface EmitterConfig {
  x: number;
  y: number;
  rate?: number;
  life?: number;
  speed?: number;
  spread?: number;
  size?: number;
  endSize?: number;
  color?: string;
  endColor?: string;
  gravity?: number;
  fade?: boolean;
  burst?: number;
  maxParticles?: number;
}

export class ParticleSystem {
  particles: Particle[] = [];
  private accumulator = 0;
  maxParticles = 1000;

  emit(config: EmitterConfig, delta: number): void {
    const cap = config.maxParticles ?? this.maxParticles;
    const rate = config.rate ?? 10;
    const burst = config.burst ?? 0;

    if (burst > 0) {
      for (let i = 0; i < burst && this.particles.length < cap; i++) {
        this.spawnOne(config);
      }
    }

    this.accumulator += delta;
    const interval = 1 / rate;
    while (this.accumulator >= interval && this.particles.length < cap) {
      this.accumulator -= interval;
      this.spawnOne(config);
    }
  }

  private spawnOne(config: EmitterConfig): void {
    const speed = config.speed ?? 100;
    const spread = config.spread ?? Math.PI * 2;
    const angle = (Math.random() - 0.5) * spread;
    const vx = Math.cos(angle) * speed * (0.5 + Math.random() * 0.5);
    const vy = Math.sin(angle) * speed * (0.5 + Math.random() * 0.5);
    this.particles.push(new Particle({
      x: config.x,
      y: config.y,
      vx,
      vy,
      life: config.life ?? 1,
      size: config.size ?? 4,
      endSize: config.endSize,
      color: config.color ?? "#ffffff",
      endColor: config.endColor,
      gravity: config.gravity ?? 0,
      fade: config.fade ?? true,
    }));
  }

  update(delta: number): void {
    this.particles = this.particles.filter((p) => p.update(delta));
  }

  render(renderer: any): void {
    for (const p of this.particles) {
      const half = p.size / 2;
      renderer.fillRect(
        p.position.x - half,
        p.position.y - half,
        p.size,
        p.size,
        p.color
      );
    }
  }

  get count(): number {
    return this.particles.length;
  }

  clear(): void {
    this.particles = [];
    this.accumulator = 0;
  }
}
