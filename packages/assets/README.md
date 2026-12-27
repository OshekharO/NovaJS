# @oshekharo/assets

Asset loading (images, JSON) with caching for NovaJS.

## Install
```bash
npm install @oshekharo/assets
```

## Usage
```ts
import { Assets } from "@oshekharo/assets";
const assets = new Assets();
const img = await assets.loadImage("player.png");
```
