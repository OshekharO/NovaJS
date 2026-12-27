# Input Handling

The `@novajs-engine/input` package provides keyboard, pointer, and gamepad input.

## Keyboard

```ts
import { Input } from "@novajs-engine/input";

const input = new Input();
if (input.isDown("a") || input.isDown("arrowleft")) { /* move left */ }
if (input.wasPressed("space")) { /* jump */ }
input.endFrame(); // call at end of update
```

## Pointer

```ts
const pos = input.pointerPosition; // { x, y }
if (input.pointerDown) { /* clicking */ }
```

## Gamepad

```ts
import { GamepadInput } from "@novajs-engine/input";

const pad = new GamepadInput(0);
if (pad.connected && pad.isDown(0)) { /* button 0 pressed */ }
const x = pad.axis(0); // left stick X
```