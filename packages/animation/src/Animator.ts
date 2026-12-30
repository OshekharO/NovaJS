import { Frame, SpriteAnimation } from "./index.js";

export interface AnimatorState {
  animation: SpriteAnimation;
  onEnter?: () => void;
  onExit?: () => void;
}

export interface Transition {
  from: string;
  to: string;
  condition?: () => boolean;
}

export class Animator {
  private states = new Map<string, AnimatorState>();
  private currentState?: string;
  private transitions: Transition[] = [];

  addState(name: string, animation: SpriteAnimation, opts?: AnimatorState): void {
    this.states.set(name, { animation, ...opts });
    if (!this.currentState) this.currentState = name;
  }

  removeState(name: string): void {
    if (this.currentState === name) this.currentState = undefined;
    this.states.delete(name);
    // Drop transitions that reference the removed state.
    this.transitions = this.transitions.filter(
      (t) => t.from !== name && t.to !== name
    );
  }

  setState(name: string): void {
    if (!this.states.has(name)) {
      throw new Error(`NovaJS: animation state "${name}" not found.`);
    }
    if (this.currentState === name) return;
    this.states.get(this.currentState!)?.onExit?.();
    this.currentState = name;
    this.states.get(name)?.onEnter?.();
    this.states.get(name)!.animation.reset();
  }

  addTransition(transition: Transition): void {
    this.transitions.push(transition);
  }

  update(delta: number): void {
    if (!this.playing) return;
    // auto transitions
    for (const t of this.transitions) {
      if (this.currentState === t.from && (!t.condition || t.condition())) {
        this.setState(t.to);
        break;
      }
    }
    this.states.get(this.currentState!)?.animation.update(delta);
  }

  get currentAnimation(): SpriteAnimation | undefined {
    return this.states.get(this.currentState!)?.animation;
  }

  get currentFrame(): Frame | undefined {
    return this.currentAnimation?.currentFrame;
  }

  get state(): string | undefined {
    return this.currentState;
  }

  playing = true;
}
