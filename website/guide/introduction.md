# Introduction

NovaJS is a **modular, TypeScript-first 2D game engine for the web**. It is code-first: you build games with JavaScript or TypeScript, with no visual editor required.

## Guiding principle

> Simple enough to create your first game in minutes. Powerful enough to build complete 2D games.

## What you get

- **Game lifecycle & scene management** — `Game`, `Scene`, `pushScene`/`popScene`, persistent entities.
- **Component-based entities** — attach behavior to `Entity` objects.
- **Canvas 2D rendering** with a swappable `Renderer` interface (HiDPI, batching, camera).
- **Input** — keyboard, pointer, gamepad, plus an action-mapping layer with rebinding.
- **Physics** — gravity, AABB collision, tilemap resolution.
- **Animation** — sprite sheets and a state-machine `Animator`.
- **Audio** — Web Audio loading & playback.
- **Assets** — image/JSON loading + texture atlases.
- **Math** — `Vector2`, `Rect`.
- **Tweening** — easing-based property animation.
- **Object pooling** — for bullets, particles, and other high-churn objects.
- **Plugin & event system** — extend the engine and react to lifecycle events.

## Packages

Everything is published as `@novajs-engine/*`. Start with `core` + `renderer-canvas`; add the rest only when you need them.

## Next steps

- New here? Start with [Installation](/guide/installation), then [Getting Started](/guide/getting-started).
- Want a full walkthrough? Read [Your First Game](/guide/your-first-game).
- Already familiar with game engines? Jump to the [API Reference](/guide/api-reference).