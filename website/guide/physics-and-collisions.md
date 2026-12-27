# Physics & Collisions

The `@novajs-engine/physics` package provides AABB collision detection and resolution.

## Installation

```bash
npm install @novajs-engine/physics @novajs-engine/math
```

## Body

```ts
import { Physics, type Body } from "@novajs-engine/physics";
import { Vector2 } from "@novajs-engine/math";

const body: Body = {
  position: new Vector2(100, 100),
  velocity: new Vector2(0, 0),
  width: 32,
  height: 32,
};
```

## Physics Methods

- `physics.update(body, delta)` — apply gravity and integrate velocity.
- `physics.resolveCollision(a, b)` — push two bodies apart on smallest overlap axis.
- `physics.resolveTilemap(body, tilemap)` — resolve body against a `Tilemap`.
- `aabbOverlap(a, b)` — check if two bodies overlap.

## Tilemap Collision

```ts
import { Tilemap } from "@novajs-engine/core";

const tilemap = new Tilemap({ tileWidth: 32, tileHeight: 32, columns: 25, rows: 19, layers: [{ data: [...], solid: [...] }] });
physics.resolveTilemap(body, tilemap);
```