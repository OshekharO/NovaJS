# Particle System

`@novajs-engine/particles` provides burst and continuous particle emission with gravity, life decay, fade, size scaling, and color interpolation.

## Installation

```bash
npm install @novajs-engine/particles
```

## Basic Usage

```ts
import { ParticleSystem } from "@novajs-engine/particles";

const emitter = new ParticleSystem();
emitter.maxParticles = 1000;

// Emit a burst
emitter.emit({
  x: 400,
  y: 300,
  burst: 50,
  life: 1,
  speed: 50,
  spread: Math.PI * 2,
  gravity: 100,
  size: 4,
  endSize: 0,
  color: "#ffffff",
  endColor: "#ff0000",
  fade: true,
});

// In your update loop:
emitter.update(delta);
emitter.render(renderer);
```

## Options (`EmitterConfig`)

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `x`, `y` | `number` | `0` | Emission point. |
| `rate` | `number` | `10` | Particles per second. |
| `burst` | `number` | `0` | Particles to emit immediately. |
| `life` | `number` | `1` | Particle lifetime in seconds. |
| `speed` | `number` | `100` | Initial speed. |
| `spread` | `number` | `Math.PI * 2` | Emission angle spread in radians. |
| `gravity` | `number` | `0` | Vertical acceleration. |
| `fade` | `boolean` | `true` | Fade alpha over lifetime. |
| `size` / `endSize` | `number` | `4` / same | Size interpolation. |
| `color` / `endColor` | `string` | `"#fff"` / same | Color interpolation. |
| `maxParticles` | `number` | `1000` | Hard cap on active particles. |

## API

- `emit(config)` — emit particles (burst + rate-based).
- `update(delta)` — advance simulation.
- `render(renderer)` — draw all active particles.
- `clear()` — remove all particles.
- `count` — number of active particles.

## Example: Explosion

```ts
const explosion = new ParticleSystem();
explosion.maxParticles = 60;

explosion.emit({
  x: player.x,
  y: player.y,
  burst: 30,
  life: 0.6,
  speed: 120,
  spread: Math.PI * 2,
  gravity: 60,
  size: 6,
  endSize: 0,
  color: "#ffaa00",
  endColor: "#ff0000",
  fade: true,
});

// In your game loop:
explosion.update(delta);
explosion.render(renderer);
```