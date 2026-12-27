# Audio & Animation

## Animation

```ts
import { SpriteAnimation, Animator } from "@novajs-engine/animation";

const frames = [{ x: 0, y: 0, width: 32, height: 32 }, { x: 32, y: 0, width: 32, height: 32 }];
const anim = new SpriteAnimation(frames, 0.1, true); // frames, duration, loop
anim.update(delta);
const frame = anim.currentFrame;
```

## Animation State Machine

```ts
const animator = new Animator();
animator.addState("idle", idleAnim);
animator.addState("run", runAnim);
animator.addTransition({ from: "idle", to: "run", condition: () => moving });
animator.update(delta);
const frame = animator.currentFrame;
```

## Audio

The `@novajs-engine/audio` package provides a Web Audio player. See the package README for details.