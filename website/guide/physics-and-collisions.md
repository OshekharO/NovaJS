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

## Tilemap Loading

Load from JSON or Tiled (`.tmj`) format:

```ts
import { Tilemap } from "@novajs-engine/core";

// From a NovaJS JSON project file
const map = Tilemap.fromJSON(jsonData);

// From a Tiled map export (mark solid tile GIDs)
const solidGids = new Set([1, 2, 3]);
const tiledMap = Tilemap.fromTiled(tiledJson, solidGids);

// Serialize back
const saved = tiledMap.toJSON();
```

Multiple layers are supported — layers whose name contains "collision" or "solid" are treated as solid layers automatically.