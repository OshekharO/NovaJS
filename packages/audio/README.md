# @oshekharo/audio

Web Audio based sound effects for NovaJS.

## Install
```bash
npm install @oshekharo/audio
```

## Usage
```ts
import { AudioPlayer } from "@oshekharo/audio";
const audio = new AudioPlayer();
await audio.load("jump", "jump.wav");
audio.play("jump");
```
