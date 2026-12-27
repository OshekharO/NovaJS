# @novajs-engine/audio

Web Audio based sound effects for NovaJS.

## Install
```bash
npm install @novajs-engine/audio
```

## Usage
```ts
import { AudioPlayer } from "@novajs-engine/audio";
const audio = new AudioPlayer();
await audio.load("jump", "jump.wav");
audio.play("jump");
```
