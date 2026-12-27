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

## Action Mapping

Map physical inputs (keys, mouse, gamepad buttons/axes) to logical actions like `"jump"` or `"move-left"`.

```ts
import { Input, GamepadInput, ActionMap } from "@novajs-engine/input";

const input = new Input();
const pad = new GamepadInput(0);
const actions = new ActionMap(input, pad);

// Bind keys to actions
actions.bind("jump", { type: "key", code: " " });
actions.bind("move-left", { type: "key", code: "arrowleft" }, { type: "key", code: "a" });
actions.bind("move-right", { type: "key", code: "arrowright" }, { type: "key", code: "d" });

// Bind gamepad
actions.bind("jump", { type: "gamepad-button", code: "0" });
actions.bind("move-left", { type: "gamepad-axis", code: "0:neg", threshold: 0.5 });

// Check state
if (actions.isDown("jump")) { /* jumping */ }
if (actions.wasPressed("jump")) { /* jump pressed this frame */ }
```

## Configurable Controls & Rebinding

`RebindHelper` captures the next physical input and binds it to an action — perfect for settings screens.

```ts
import { Input, ActionMap, RebindHelper } from "@novajs-engine/input";

const input = new Input();
const actions = new ActionMap(input);
const rebind = new RebindHelper();

// Start rebinding "jump" — call this from a UI button click
rebind.start("jump", (action, binding) => {
  actions.bind(action, binding);
  console.log(`${action} rebound to ${binding.code}`);
});

// In your input loop, when any key/gamepad button is pressed:
window.addEventListener("keydown", (e) => {
  if (rebind.isActive) {
    rebind.captureKey(e.key);
  }
});
```

### Default Bindings

```ts
import { DEFAULT_KEYBINDINGS, DEFAULT_ACTIONS } from "@novajs-engine/input";

const actions = new ActionMap(input);
// Apply defaults
for (const [action, bindings] of Object.entries(DEFAULT_KEYBINDINGS)) {
  actions.setBinding(action, ...bindings);
}
```
