type EasingFn = (t: number) => number;

/** Common easing functions. */
export const Easing = {
  linear: (t: number) => t,
  easeIn: (t: number) => t * t,
  easeOut: (t: number) => 1 - (1 - t) * (1 - t),
  easeInOut: (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  easeInQuad: (t: number) => t * t,
  easeOutQuad: (t: number) => 1 - (1 - t) * (1 - t),
  easeInOutQuad: (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
  easeInCubic: (t: number) => t * t * t,
  easeOutCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  easeInOutCubic: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
};

interface TweenOptions<Obj> {
  from: Partial<Obj>;
  to: Partial<Obj>;
  duration: number;
  easing?: EasingFn;
  onUpdate?: (obj: Obj, t: number) => void;
  onComplete?: () => void;
  loop?: boolean;
  yoyo?: boolean;
  delay?: number;
}

/**
 * A single numeric/property tween. Call `update(delta)` each frame.
 *
 * ```ts
 * const tween = new Tween({
 *   from: { x: 0 },
 *   to: { x: 100 },
 *   duration: 1,
 *   easing: Easing.easeOut,
 *   onUpdate: (obj) => (entity.x = obj.x),
 * });
 * ```
 */
export class Tween<Obj extends object> {
  private obj: Obj;
  private elapsed = 0;
  private completed = false;
  private reversed = false;
  private readonly from: Record<string, number>;
  private readonly to: Record<string, number>;
  private readonly start: Record<string, number>;
  private readonly delta: Record<string, number>;
  private duration!: number;
  private easing!: EasingFn;
  private loop!: boolean;
  private yoyo!: boolean;
  private delayRemaining!: number;
  private onUpdate: (obj: Obj, t: number) => void = () => {};
  private onComplete: () => void = () => {};

  constructor(options: TweenOptions<Obj>) {
    const target = options.from as Obj;
    this.obj = {} as Obj;
    this.from = {};
    this.to = {};
    this.start = {};
    this.delta = {};

    for (const key of Object.keys(options.to) as Array<keyof Obj>) {
      const f = (options.from as any)[key];
      const t = (options.to as any)[key];
      if (typeof f !== "number" || typeof t !== "number") continue;
      this.from[key as string] = f;
      this.to[key as string] = t;
      this.start[key as string] = f;
      this.delta[key as string] = t - f;
      (this.obj as any)[key] = f;
    }

    this.onUpdate = options.onUpdate ?? (() => {});
    this.onComplete = options.onComplete ?? (() => {});
    this.duration = options.duration;
    this.easing = options.easing ?? Easing.linear;
    this.loop = options.loop ?? false;
    this.yoyo = options.yoyo ?? false;
    this.delayRemaining = options.delay ?? 0;
  }

  update(delta: number): boolean {
    if (this.completed) return true;
    if (this.delayRemaining > 0) {
      // Account for the whole delay, not just the part that fits in this frame:
      // the overflow past the delay should advance the tween, not be discarded
      // or over-counted as elapsed.
      const pending = this.delayRemaining;
      this.delayRemaining -= delta;
      if (this.delayRemaining > 0) return false;
      delta -= pending;
      this.delayRemaining = 0;
    }

    this.elapsed += delta;
    let t = Math.min(this.elapsed / this.duration, 1);
    let eased = this.easing(t);

    if (this.reversed) eased = 1 - eased;

    for (const key of Object.keys(this.start)) {
      (this.obj as any)[key] = this.start[key] + this.delta[key] * eased;
    }
    this.onUpdate(this.obj, eased);

    if (t >= 1) {
      if (this.loop) {
        if (this.yoyo) {
          this.reversed = !this.reversed;
        }
        this.elapsed = 0;
      } else {
        this.completed = true;
        this.onComplete();
      }
    }
    return this.completed;
  }

  get isCompleted(): boolean {
    return this.completed;
  }

  stop(): void {
    this.completed = true;
  }

  /** Finish the tween immediately and fire onComplete. */
  complete(): void {
    if (this.completed) return;
    this.elapsed = this.duration;
    const eased = this.reversed ? 1 - this.easing(1) : this.easing(1);
    for (const key of Object.keys(this.start)) {
      (this.obj as any)[key] = this.start[key] + this.delta[key] * eased;
    }
    this.onUpdate(this.obj, eased);
    this.completed = true;
    this.onComplete();
  }
}

/**
 * Manages many active tweens. Call `manager.update(delta)` each frame,
 * typically inside the game's update loop.
 */
export class TweenManager {
  private tweens = new Set<Tween<any>>();

  add(tween: Tween<any>): void {
    this.tweens.add(tween);
  }

  remove(tween: Tween<any>): void {
    this.tweens.delete(tween);
  }

  update(delta: number): void {
    for (const tween of this.tweens) {
      tween.update(delta);
      if (tween.isCompleted) this.tweens.delete(tween);
    }
  }

  get count(): number {
    return this.tweens.size;
  }

  clear(): void {
    this.tweens.clear();
  }
}
