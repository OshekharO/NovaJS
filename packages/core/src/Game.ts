import type { Renderer } from "./Renderer.js";
import type { Scene } from "./Scene.js";
import type { Plugin } from "./Plugin.js";
import { EventEmitter } from "./Events.js";
import { Camera } from "./Camera.js";

export interface GameOptions {
  renderer: Renderer;
  background?: string;
  maxDelta?: number;
  plugins?: Plugin[];
  camera?: Camera;
}

export class Game {
  private renderer: Renderer;
  private background: string;
  private maxDelta: number;

  private currentScene?: Scene;
  private running = false;
  private frameId = 0;
  private previousTime = 0;

  readonly events = new EventEmitter();
  private plugins: Plugin[] = [];
  camera?: Camera;

  constructor(options: GameOptions) {
    if (!options?.renderer) {
      throw new Error("NovaJS: Game requires a renderer. Pass { renderer } in GameOptions.");
    }
    this.renderer = options.renderer;
    this.background = options.background ?? "#111827";
    this.maxDelta = options.maxDelta ?? 0.05;
    this.camera = options.camera;

    for (const plugin of options.plugins ?? []) {
      this.use(plugin);
    }
  }

  use(plugin: Plugin): this {
    this.plugins.push(plugin);
    plugin.install(this);
    return this;
  }

  start(scene: Scene): void {
    if (!scene) {
      throw new Error("NovaJS: Game.start requires a Scene.");
    }
    this.stop();

    this.currentScene = scene;
    this.currentScene.create();

    this.running = true;
    this.previousTime = 0;

    this.events.emit("scene:start", scene);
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
    this.events.emit("update", delta);

    this.renderer.clear(this.background);
    (this.renderer as any).setCamera?.(this.camera);
    this.currentScene.render(this.renderer);
    this.renderer.flush();

    this.frameId = requestAnimationFrame(this.loop);
  };

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frameId);

    const hadScene = !!this.currentScene;
    this.currentScene?.destroy();
    if (hadScene) this.events.emit("scene:stop");
    this.currentScene = undefined;
  }

  setScene(scene: Scene): void {
    if (!scene) {
      throw new Error("NovaJS: setScene requires a Scene.");
    }
    this.currentScene?.destroy();
    this.currentScene = scene;
    this.currentScene.create();
    this.events.emit("scene:change", scene);
  }

  get isRunning(): boolean {
    return this.running;
  }

  get rendererInstance(): Renderer {
    return this.renderer;
  }
}
