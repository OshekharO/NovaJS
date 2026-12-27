# Installation

## Prerequisites

- Node.js 18 or later
- npm, pnpm, or yarn

## Quick Start (CLI)

The fastest way to start a new project:

```bash
npx @novajs-engine/create-novajs my-game
cd my-game
npm install
npm run dev
```

Choose a template:

```bash
npx @novajs-engine/create-novajs my-game --template=platformer
```

Available templates: `basic` (default), `platformer`.

## Manual Installation

Install the core and a renderer:

```bash
npm install @novajs-engine/core @novajs-engine/renderer-canvas
```

Or with pnpm:

```bash
pnpm add @novajs-engine/core @novajs-engine/renderer-canvas
```

## Optional Packages

| Package | Description |
|---------|-------------|
| `@novajs-engine/math` | Vector2, Rect utilities |
| `@novajs-engine/input` | Keyboard, pointer, gamepad |
| `@novajs-engine/assets` | Image/JSON loader, TextureAtlas |
| `@novajs-engine/physics` | AABB collision, tilemap collision |
| `@novajs-engine/animation` | Sprite animations, Animator |
| `@novajs-engine/audio` | Web Audio player |
| `@novajs-engine/particles` | Particle system |
| `@novajs-engine/debug` | Debug overlay |

## TypeScript

NovaJS is written in TypeScript and ships type definitions. No additional setup needed.