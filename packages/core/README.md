# @novajs-engine/core

Core of the NovaJS 2D game engine: Game, Scene, Entity, Component, Renderer interface, and events.

## Install
```bash
npm install @novajs-engine/core
```

## Usage
```ts
import { Game, Scene, Entity } from "@novajs-engine/core";
const game = new Game({ renderer, background: "#111827" });
game.start(new MainScene());
```

See https://github.com/OshekharO/NovaJS for full docs.
