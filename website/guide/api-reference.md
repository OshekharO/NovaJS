# API Reference

## Core (`@novajs-engine/core`)

### Game

```ts
class Game {
  constructor(options: GameOptions);
  start(scene: Scene): void;
  stop(): void;
  setScene(scene: Scene): void;
  use(plugin: Plugin): this;
  readonly isRunning: boolean;
  readonly rendererInstance: Renderer;
  readonly events: EventEmitter;
}
```

### Scene

```ts
abstract class Scene {
  add(entity: Entity): Entity;
  remove(entity: Entity): void;
  create(): void;
  update(delta: number): void;
  render(renderer: Renderer): void;
  destroy(): void;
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
  x: number; y: number; zoom: number;
  constructor(x?, y?, zoom?);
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
}
```

### EventEmitter

```ts
class EventEmitter {
  on(event, handler): () => void;
  off(event, handler): void;
  emit(event, ...args): void;
  once(event, handler): void;
}
```

## Renderer (`@novajs-engine/renderer-canvas`)

### CanvasRenderer

```ts
class CanvasRenderer implements Renderer {
  constructor(canvas, options?);
  setCamera(camera): void;
  drawText(text, x, y, color?, size?): void;
  resize(width, height): void;
  destroy(): void;
}
```