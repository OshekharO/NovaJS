# @novajs-engine/assets

Asset loading (images, JSON) with caching for NovaJS.

## Install
```bash
npm install @novajs-engine/assets
```

## Usage
```ts
import { Assets } from "@novajs-engine/assets";
const assets = new Assets();
const img = await assets.loadImage("player.png");
```
