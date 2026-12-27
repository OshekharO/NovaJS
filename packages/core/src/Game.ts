import type { Renderer } from "./Renderer.js";
import type { Scene } from "./Scene.js";

export interface GameOptions {
  renderer: Renderer;
  background?: string;
  maxDelta?: number;
}

export class Game {
  private renderer: Renderer;
  private background: string;
  private maxDelta: number;

  private currentScene?: Scene;
  private running = false;
  private frameId = 0;
  private previousTime = 0;

  constructor(options: GameOptions) {
    this.renderer = options.renderer;
    this.background = options.background ?? "#111827";
    this.maxDelta = options.maxDelta ?? 0.05;
  }

  start(scene: Scene): void {
    this.stop();

    this.currentScene = scene;
    this.currentScene.create();

    this.running = true;
    this.previousTime = 0;

    this.frameId = requestAnimationFrame(this.loop);
  }

  private loop = (time: number): void => {
    if (!this.running || !this.currentScene) return;

    const delta =
      this.previousTime === 0
        ? 0
        : Math.min((time - this.previousTime) / 1000, this.maxDelta);

    this.previousTime = time;

    this.currentScene.update(delta);

    this.renderer.clear(this.background);
    this.currentScene.render(this.renderer);

    this.frameId = requestAnimationFrame(this.loop);
  };

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frameId);

    this.currentScene?.destroy();
    this.currentScene = undefined;
  }

  setScene(scene: Scene): void {
    this.currentScene?.destroy();
    this.currentScene = scene;
    this.currentScene.create();
  }

  get isRunning(): boolean {
    return this.running;
  }
}
