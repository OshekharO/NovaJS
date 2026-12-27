# Object Pooling

`@novajs-engine/object-pool` provides a generic object pool for reusing short-lived objects (particles, bullets, enemies) without garbage collection pauses.

## Installation

```bash
npm install @novajs-engine/object-pool
```

## Basic Usage

```ts
import { ObjectPool } from "@novajs-engine/object-pool";

const bulletPool = new ObjectPool({
  factory: () => ({ active: false, x: 0, y: 0, vx: 0, vy: 0 }),
  reset: (b) => { b.active = false; },
  preWarm: 50, // create 50 bullets up front
});

// Borrow
const bullet = bulletPool.acquire();
bullet.active = true;
bullet.x = 100;
bullet.y = 100;

// Return
bulletPool.release(bullet);
```

## Options

| Option | Type | Description |
|--------|------|-------------|
| `factory` | `() => T` | Creates a new object when the pool is empty. |
| `reset` | `(item: T) => void` | Called when an object is released, before reuse. |
| `maxSize` | `number` | Maximum objects the pool can create (default: `Infinity`). |
| `preWarm` | `number` | How many objects to create immediately. |

## API

- `acquire()` — borrow an object from the pool.
- `release(item)` — return an object to the pool (calls `reset`).
- `releaseAll()` — return all in-use objects at once.
- `size` — total objects (available + in use).
- `availableSize` — objects ready to borrow.
- `inUseSize` — objects currently borrowed.
- `clear()` — empty the pool entirely.

## Example: Particle Pool

```ts
const particlePool = new ObjectPool({
  factory: () => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0, maxLife: 1 }),
  reset: (p) => { p.life = 0; },
  preWarm: 100,
});

function spawnParticle(x: number, y: number) {
  const p = particlePool.acquire();
  p.x = x; p.y = y;
  p.vx = (Math.random() - 0.5) * 100;
  p.vy = (Math.random() - 0.5) * 100;
  p.maxLife = 0.5 + Math.random() * 0.5;
  return p;
}

// In update loop:
for (const p of activeParticles) {
  p.life += delta;
  if (p.life >= p.maxLife) {
    particlePool.release(p);
  }
}
```