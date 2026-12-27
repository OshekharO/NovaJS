export interface Frame {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class SpriteAnimation {
  frames: Frame[];
  frameDuration: number;
  loop: boolean;
  private elapsed = 0;
  private index = 0;
  playing = true;

  constructor(frames: Frame[], frameDuration = 0.1, loop = true) {
    this.frames = frames;
    this.frameDuration = frameDuration;
    this.loop = loop;
  }

  update(delta: number) {
    if (!this.playing || this.frames.length === 0) return;
    this.elapsed += delta;
    while (this.elapsed >= this.frameDuration) {
      this.elapsed -= this.frameDuration;
      this.index++;
      if (this.index >= this.frames.length) {
        if (this.loop) this.index = 0;
        else { this.index = this.frames.length - 1; this.playing = false; }
      }
    }
  }

  get currentFrame(): Frame {
    return this.frames[this.index] ?? this.frames[0];
  }

  reset() { this.index = 0; this.elapsed = 0; this.playing = true; }
  play() { this.playing = true; }
  stop() { this.playing = false; }
}

export { Animator, type AnimatorState, type Transition } from "./Animator.js";