# @oshekharo/core

Core of the NovaJS 2D game engine: Game, Scene, Entity, Component, Renderer interface, and events.

## Install
```bash
npm install @oshekharo/core
```

## Usage
```ts
import { Game, Scene, Entity } from "@oshekharo/core";
const game = new Game({ renderer, background: "#111827" });
game.start(new MainScene());
```

See https://github.com/OshekharO/NovaJS for full docs.
