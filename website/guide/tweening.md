# Tweening & Easing

`@novajs-engine/tween` provides property interpolation with easing functions and a manager to drive many tweens per frame.

## Installation

```bash
npm install @novajs-engine/tween
```

## Basic Usage

```ts
import { Tween, Easing } from "@novajs-engine/tween";

const tween = new Tween({
  from: { x: 0 },
  to: { x: 200 },
  duration: 1, // seconds
  easing: Easing.easeOut,
  onUpdate: (obj) => (entity.x = obj.x),
  onComplete: () => console.log("done"),
});

tweenManager.add(tween);
```

## Easing Functions

| Easing | Description |
|--------|-------------|
| `Easing.linear` | Constant speed. |
| `Easing.easeIn` / `easeOut` / `easeInOut` | Smooth acceleration/deceleration. |
| `Easing.easeInQuad` / `easeOutQuad` / `easeInOutQuad` | Quadratic curves. |
| `Easing.easeInCubic` / `easeOutCubic` / `easeInOutCubic` | Cubic curves. |

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `from` | `object` | — | Starting property values. |
| `to` | `object` | — | Target property values (numbers only). |
| `duration` | `number` | — | Seconds to complete. |
| `easing` | `EasingFn` | `linear` | Easing function. |
| `onUpdate` | `(obj, t) => void` | — | Called each frame with interpolated object and progress `0..1`. |
| `onComplete` | `() => void` | — | Called when the tween finishes. |
| `loop` | `boolean` | `false` | Restart when complete. |
| `yoyo` | `boolean` | `false` | Reverse direction on each loop (requires `loop`). |
| `delay` | `number` | `0` | Seconds to wait before starting. |

## TweenManager

```ts
import { TweenManager } from "@novajs-engine/tween";

const tweenManager = new TweenManager();

// In your game update loop:
tweenManager.update(delta);

tweenManager.add(tween);
tweenManager.remove(tween);
tweenManager.clear();
console.log(tweenManager.count); // active tweens
```

## Example: Move + Fade Entity

```ts
const moveTween = new Tween({
  from: { x: 0, alpha: 1 },
  to: { x: 300, alpha: 0 },
  duration: 2,
  easing: Easing.easeInOutQuad,
  onUpdate: (obj) => {
    entity.x = obj.x;
    entity.alpha = obj.alpha;
  },
  onComplete: () => entity.destroy(),
});

tweenManager.add(moveTween);
```