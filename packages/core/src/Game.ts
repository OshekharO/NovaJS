import type { Renderer } from "./Renderer.js";
import { Scene } from "./Scene.js";
import type { Plugin } from "./Plugin.js";
import { EventEmitter } from "./Events.js";
import { Camera } from "./Camera.js";
import { Entity } from "./Entity.js";
import {
  NovaJSError,
  NovaJSEngineError,
  NovaJSNotFoundError,
  NovaJSInvalidStateError,
} from "./Errors.js";

export interface GameEvents {
  [key: string]: unknown[];
  "update": [delta: number];
  "scene:start": [scene: Scene];
  "scene:change": [scene: Scene];
  "scene:push": [scene: Scene];
  "scene:pop": [scene: Scene];
  "scene:stop": [];
}

export interface GameOptions {
  renderer: Renderer;
  background?: string;
  maxDelta?: number;
  plugins?: Plugin[];
  camera?: Camera;
  debug?: boolean;
}

/**
 * A system runs logic every frame alongside scenes. Systems are useful
 * for cross-cutting concerns (e.g. physics integration, animation
 * updates) that shouldn't live inside a single scene.
 */
export interface System {
  name: string;
  enabled?: boolean;
  update(delta: number): void;
}

export interface DebugInfo {
  isRunning: boolean;
  sceneCount: number;
  entityCount: number;
  persistentEntityCount: number;
  systemCount: number;
  pluginCount: number;
  maxDelta: number;
  background: string;
  camera?: { x: number; y: number; zoom: number };
}

export class Game {
  private renderer: Renderer;
  private background: string;
  private maxDelta: number;
  private debug: boolean;

  private currentScene?: Scene;
  private sceneStack: Scene[] = [];
  private running = false;
  private frameId = 0;
  private previousTime = 0;

  readonly events = new EventEmitter<GameEvents>();
  private plugins: Plugin[] = [];
  private systems: System[] = [];
  camera?: Camera;

  // Entities that persist across scene changes
  private persistentEntities: Entity[] = [];

  constructor(options: GameOptions) {
    if (!options?.renderer) {
      throw new NovaJSEngineError("Game requires a renderer. Pass { renderer } in GameOptions.", {
        code: "nova_missing_renderer",
      });
    }
    this.renderer = options.renderer;
    this.background = options.background ?? "#111827";
    this.maxDelta = options.maxDelta ?? 0.05;
    this.debug = options.debug ?? false;
    this.camera = options.camera;

    for (const plugin of options.plugins ?? []) {
      this.use(plugin);
    }

    if (this.debug) {
      this.events.on("scene:start", (s) => this.log(`scene:start ${s.constructor.name}`));
      this.events.on("scene:change", (s) => this.log(`scene:change ${s.constructor.name}`));
      this.events.on("scene:push", (s) => this.log(`scene:push ${s.constructor.name}`));
      this.events.on("scene:pop", (s) => this.log(`scene:pop ${s.constructor.name}`));
      this.events.on("scene:stop", () => this.log("scene:stop"));
    }
  }

  private log(message: string): void {
    if (this.debug) {
      console.log(`[NovaJS] ${message}`);
    }
  }

  use(plugin: Plugin): this {
    this.plugins.push(plugin);
    plugin.install(this);
    plugin.onStart?.(this);
    return this;
  }

  // ---- Persistent entities ----

  addPersistent(entity: Entity): this {
    this.persistentEntities.push(entity);
    return this;
  }

  removePersistent(entity: Entity): this {
    this.persistentEntities = this.persistentEntities.filter((e) => e !== entity);
    return this;
  }

  // ---- Systems ----

  addSystem(system: System): this {
    if (this.systems.some((s) => s.name === system.name)) {
      throw new NovaJSInvalidStateError(
        `System "${system.name}" is already registered.`,
        { code: "nova_duplicate_system" }
      );
    }
    this.systems.push(system);
    return this;
  }

  removeSystem(name: string): System | undefined {
    const idx = this.systems.findIndex((s) => s.name === name);
    if (idx === -1) return undefined;
    return this.systems.splice(idx, 1)[0];
  }

  get systemsList(): Readonly<System[]> {
    return this.systems;
  }

  // ---- Scene lifecycle ----

  start(scene: Scene): void {
    if (!scene) {
      throw new NovaJSEngineError("Game.start requires a Scene.", { code: "nova_missing_scene" });
    }
    if (this.running) {
      throw new NovaJSInvalidStateError("Game is already running. Call stop() first.", {
        code: "nova_already_running",
      });
    }
    this.stop();

    this.currentScene = scene;
    this.currentScene.create();
    this.currentScene.onEnter();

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

    // Run enabled systems before scenes
    for (const system of this.systems) {
      if (system.enabled !== false) system.update(delta);
    }

    this.currentScene.update(delta);
    for (const e of this.persistentEntities) e.update(delta);
    this.events.emit("update", delta);

    this.renderer.clear(this.background);
    (this.renderer as any).setCamera?.(this.camera);
    this.currentScene.render(this.renderer);
    for (const e of this.persistentEntities) e.render(this.renderer as any);
    this.renderer.flush();

    this.frameId = requestAnimationFrame(this.loop);
  };

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frameId);

    const hadScene = !!this.currentScene;
    this.currentScene?.onExit();
    this.currentScene?.destroy();
    for (const e of this.sceneStack) e.destroy();
    this.sceneStack = [];
    // Run plugin onStop hooks
    for (const plugin of this.plugins) {
      plugin.onStop?.(this);
    }
    if (hadScene) this.events.emit("scene:stop");
    this.currentScene = undefined;
  }

  setScene(scene: Scene): void {
    if (!scene) {
      throw new NovaJSEngineError("setScene requires a Scene.", { code: "nova_missing_scene" });
    }
    this.currentScene?.onExit();
    this.currentScene?.destroy();
    // Destroy any scenes still on the stack so their entities/hooks don't leak.
    // They already received onExit when pushed, so only destroy here.
    for (const stacked of this.sceneStack) {
      stacked.destroy();
    }
    this.sceneStack = [];
    this.currentScene = scene;
    this.currentScene.create();
    this.currentScene.onEnter();
    this.events.emit("scene:change", scene);
  }

  pushScene(scene: Scene): void {
    if (!scene) {
      throw new NovaJSEngineError("pushScene requires a Scene.", { code: "nova_missing_scene" });
    }
    if (this.currentScene) {
      this.sceneStack.push(this.currentScene);
      this.currentScene.onExit();
    }
    this.currentScene = scene;
    this.currentScene.create();
    this.currentScene.onEnter();
    this.events.emit("scene:push", scene);
  }

  popScene(): Scene | undefined {
    if (this.sceneStack.length === 0) return undefined;
    this.currentScene?.onExit();
    this.currentScene?.destroy();
    const prev = this.sceneStack.pop();
    this.currentScene = prev;
    this.currentScene?.onEnter();
    if (this.currentScene) this.events.emit("scene:pop", this.currentScene);
    return this.currentScene;
  }

  getScene(): Scene | undefined {
    return this.currentScene;
  }

  get sceneStackSize(): number {
    return this.sceneStack.length;
  }

  get isRunning(): boolean {
    return this.running;
  }

  get rendererInstance(): Renderer {
    return this.renderer;
  }

  // ---- Debugging ----

  getDebugInfo(): DebugInfo {
    const entityCount = this.currentScene ? this.currentScene.entityCount : 0;
    return {
      isRunning: this.running,
      sceneCount: this.sceneStack.length + (this.currentScene ? 1 : 0),
      entityCount,
      persistentEntityCount: this.persistentEntities.length,
      systemCount: this.systems.length,
      pluginCount: this.plugins.length,
      maxDelta: this.maxDelta,
      background: this.background,
      camera: this.camera
        ? { x: this.camera.x, y: this.camera.y, zoom: this.camera.zoom }
        : undefined,
    };
  }
}
