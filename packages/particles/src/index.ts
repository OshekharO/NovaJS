import { Vector2 } from "@novajs-engine/math";

export interface ParticleOptions {
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  life?: number;
  size?: number;
  color?: string;
  gravity?: number;
  fade?: boolean;
}

export class Particle {
  position: Vector2;
  velocity: Vector2;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
  fade: boolean;
  alpha = 1;

  constructor(opts: ParticleOptions = {}) {
    this.position = new Vector2(opts.x ?? 0, opts.y ?? 0);
    this.velocity = new Vector2(opts.vx ?? 0, opts.vy ?? 0);
    this.life = opts.life ?? 1;
    this.maxLife = this.life;
    this.size = opts.size ?? 4;
    this.color = opts.color ?? "#ffffff";
    this.gravity = opts.gravity ?? 0;
    this.fade = opts.fade ?? true;
  }

  update(delta: number): boolean {
    this.velocity.y += this.gravity * delta;
    this.position = this.position.add(this.velocity.scale(delta));
    this.life -= delta;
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
  color?: string;
  gravity?: number;
  fade?: boolean;
  burst?: number;
}

export class ParticleSystem {
  particles: Particle[] = [];
  private accumulator = 0;

  emit(config: EmitterConfig, delta: number): void {
    const rate = config.rate ?? 10;
    const burst = config.burst ?? 0;

    if (burst > 0) {
      for (let i = 0; i < burst; i++) {
        this.spawnOne(config);
      }
    }

    this.accumulator += delta;
    const interval = 1 / rate;
    while (this.accumulator >= interval) {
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
      color: config.color ?? "#ffffff",
      gravity: config.gravity ?? 0,
      fade: config.fade ?? true,
    }));
  }

  update(delta: number): void {
    this.particles = this.particles.filter((p) => p.update(delta));
  }

  render(renderer: any): void {
    for (const p of this.particles) {
      renderer.fillRect(
        p.position.x - p.size / 2,
        p.position.y - p.size / 2,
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
