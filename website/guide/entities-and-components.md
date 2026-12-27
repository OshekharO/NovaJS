# Entities & Components

Entities are game objects. Components add reusable behavior.

```ts
import { Entity, Component } from "@novajs-engine/core";

class Movement extends Component {
  update(delta: number) {
    this.entity.x += 100 * delta;
  }
}

const player = new Entity({ x: 0, y: 0, width: 32, height: 32, color: "#4ade80" });
player.addComponent(new Movement());
```

## Entity Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `x` | number | 0 | X position |
| `y` | number | 0 | Y position |
| `width` | number | 32 | Width |
| `height` | number | 32 | Height |
| `color` | string | "#ffffff" | Fill color |
| `z` | number | 0 | Render layer (higher = on top) |

## Component Lifecycle

- `onAttach()` — called when added to an entity.
- `update(delta)` — called each frame if `enabled` is true.
- `onDestroy()` — called when removed or entity destroyed.

## Methods

- `addComponent(component)` — attach a component.
- `getComponent(Type)` — retrieve a component by class.
- `removeComponent(component)` — detach and destroy.
- `update(delta)` — update all enabled components.
- `render(renderer)` — draw the entity.
- `destroy()` — destroy all components.