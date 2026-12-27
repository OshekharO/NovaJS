# API Reference

## Core (`@novajs-engine/core`)

### Game

```ts
class Game {
  constructor(options: GameOptions);
  start(scene: Scene): void;
  stop(): void;
  setScene(scene: Scene): void;
  pushScene(scene: Scene): void;
  popScene(): Scene | undefined;
  getScene(): Scene | undefined;
  use(plugin: Plugin): this;
  addPersistent(entity: Entity): this;
  removePersistent(entity: Entity): this;
  addSystem(system: System): this;
  removeSystem(name: string): System | undefined;
  readonly systemsList: Readonly<System[]>;
  readonly isRunning: boolean;
  readonly rendererInstance: Renderer;
  readonly events: EventEmitter<GameEvents>;
  readonly sceneStackSize: number;
  getDebugInfo(): DebugInfo;
}

interface System {
  name: string;
  enabled?: boolean;
  update(delta: number): void;
}

interface DebugInfo {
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

interface GameOptions {
  renderer: Renderer;
  background?: string;
  maxDelta?: number;
  plugins?: Plugin[];
  camera?: Camera;
  debug?: boolean;
}

interface GameEvents {
  "update": [delta: number];
  "scene:start": [scene: Scene];
  "scene:change": [scene: Scene];
  "scene:push": [scene: Scene];
  "scene:pop": [scene: Scene];
  "scene:stop": [];
}
```

### Scene

```ts
abstract class Scene {
  add(entity: Entity): Entity;
  remove(entity: Entity): void;
  create(): void;
  onEnter(): void;
  update(delta: number): void;
  render(renderer: Renderer): void;
  onExit(): void;
  destroy(): void;
  toJSON(): { entities: any[] };
  loadFromJSON(data: { entities?: any[] }): void;
}
```

### Entity

```ts
class Entity {
  x: number; y: number; width: number; height: number; color: string; z: number;
  constructor(options?: EntityOptions);
  addComponent<T extends Component>(component: T): T;
  getComponent<T extends Component>(type): T | undefined;
  removeComponent(component: Component): void;
  update(delta: number): void;
  render(renderer: Renderer): void;
  destroy(): void;
  toJSON(): { x, y, width, height, color, z };
  static fromJSON(data): Entity;
}
```

### Component

```ts
abstract class Component {
  entity: Entity;
  enabled: boolean;
  onAttach(): void;
  update(delta: number): void;
  onDestroy(): void;
}
```

### Camera

```ts
class Camera {
  x: number; y: number; zoom: number; rotation: number;
  viewportWidth: number; viewportHeight: number;
  constructor(x?, y?, zoom?);
  setBounds(x, y, w, h): void;
  clearBounds(): void;
  follow(targetX, targetY, smoothing?): void;
  worldToScreen(x, y): { x, y };
}
```

### Tilemap

```ts
class Tilemap {
  constructor(options: TilemapOptions);
  tileAt(layer, col, row): number;
  isSolid(col, row): boolean;
  setTile(layer, col, row, value): void;
  worldToTile(x, y): { col, row };
  render(renderer, cameraX?, cameraY?): void;
  static fromJSON(data): Tilemap;
  static fromTiled(tiled, solidGids?): Tilemap;
  toJSON(): { tileWidth, tileHeight, columns, rows, layers };
}
```

### ParticleSystem (`@novajs-engine/particles`)
```ts
class ParticleSystem {
  particles: Particle[];
  maxParticles: number;
  emit(config: EmitterConfig, delta: number): void;
  update(delta: number): void;
  render(renderer: Renderer): void;
  clear(): void;
  readonly count: number;
}

class Particle {
  position: Vector2;
  velocity: Vector2;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  alpha: number;
  update(delta: number): boolean;
}
```

```ts
class EventEmitter<T extends EventMap = EventMap> {
  on<E extends keyof T>(event: E, handler: Handler<T[E]>): () => void;
  off<E extends keyof T>(event: E, handler: Handler<T[E]>): void;
  emit<E extends keyof T>(event: E, ...args: T[E]): void;
  once<E extends keyof T>(event: E, handler: Handler<T[E]>): void;
}

interface Handler<TArgs extends unknown[] = unknown[]> (...args: TArgs) => void
interface EventMap { [key: string]: unknown[] }
```

### Errors (`@novajs-engine/core`)

All errors share a stable `code` for programmatic handling.

```ts
class NovaJSError extends Error {
  code: string;
  cause?: Error;
}

class NovaJSEngineError extends NovaJSError {}
class NovaJSNotFoundError extends NovaJSError {}
class NovaJSInvalidStateError extends NovaJSError {}
```

Common codes: `nova_engine_error`, `nova_not_found`, `nova_invalid_state`, `nova_missing_renderer`, `nova_missing_scene`, `nova_already_running`, `nova_duplicate_system`.

### Plugin (`@novajs-engine/core`)

```ts
interface Plugin {
  name: string;
  install(game: Game): void;
  onStart?(game: Game): void;
  onStop?(game: Game): void;
  onSceneChange?(game: Game, scene: Scene): void;
}
```

## Object Pool (`@novajs-engine/object-pool`)
```ts
class ObjectPool<T> {
  constructor(options: { factory: () => T; reset?: (item: T) => void; maxSize?: number; preWarm?: number });
  acquire(): T;
  release(item: T): void;
  releaseAll(): void;
  clear(): void;
  readonly size: number;
  readonly availableSize: number;
  readonly inUseSize: number;
}
```

## Tween (`@novajs-engine/tween`)
```ts
const Easing = {
  linear, easeIn, easeOut, easeInOut,
  easeInQuad, easeOutQuad, easeInOutQuad,
  easeInCubic, easeOutCubic, easeInOutCubic,
};

class Tween<Obj> {
  constructor(options: { from: Obj; to: Obj; duration: number; easing?: (t) => number; onUpdate?: (obj, t) => void; onComplete?: () => void; loop?: boolean; yoyo?: boolean; delay?: number });
  update(delta: number): boolean;
  readonly isCompleted: boolean;
  stop(): void;
}

class TweenManager {
  add(tween: Tween<any>): void;
  remove(tween: Tween<any>): void;
  update(delta: number): void;
  clear(): void;
  readonly count: number;
}
```

## Input (`@novajs-engine/input`)
```ts
class Input {
  constructor(target?: Window);
  isDown(key: string): boolean;
  wasPressed(key: string): boolean;
  wasReleased(key: string): boolean;
  readonly pointerPosition: { x: number; y: number };
  readonly pointerDown: boolean;
  endFrame(): void;
}

class GamepadInput {
  constructor(index?: number);
  readonly connected: boolean;
  isDown(button: number): boolean;
  axis(index: number): number;
  readonly buttonCount: number;
  readonly axisCount: number;
}

interface InputBinding {
  type: "key" | "mouse" | "gamepad-button" | "gamepad-axis";
  code: string;
  threshold?: number;
}

class ActionMap {
  constructor(input: Input, gamepad?: GamepadInput);
  bind(action: string, ...bindings: InputBinding[]): void;
  setBinding(action: string, ...bindings: InputBinding[]): void;
  unbind(action: string, binding: InputBinding): void;
  clear(action: string): void;
  getBindings(action: string): InputBinding[];
  isDown(action: string): boolean;
  wasPressed(action: string): boolean;
  wasReleased(action: string): boolean;
  readonly actions: string[];
}

class RebindHelper {
  readonly isActive: boolean;
  readonly action: string;
  start(action: string, onComplete: (action: string, binding: InputBinding) => void): void;
  cancel(): void;
  captureKey(key: string): void;
  captureGamepadButton(button: number): void;
}
```

## Renderer (`@novajs-engine/renderer-canvas`)

```ts
### Renderer Interface

interface Renderer {
  readonly width: number;
  readonly height: number;
  clear(color: string): void;
  fillRect(x, y, width, height, color): void;
  drawImage(image, x, y, width?, height?): void;
  drawText(text, x, y, color?, size?): void;
  flush(): void;
  resize(width, height): void;
  destroy(): void;
}
```

### CanvasRenderer

```ts
class CanvasRenderer implements Renderer {
  constructor(canvas, options?); // options: width, height, responsive, resolutionScale
  setCamera(camera): void;
  drawText(text, x, y, color?, size?): void;
  flush(): void;
  resize(width, height): void;
  destroy(): void;
}
```