# @novajs-engine/particles

Particle system for NovaJS.

## Usage

```js
import { ParticleSystem } from "@novajs-engine/particles";

const ps = new ParticleSystem();
// burst
ps.emit({ x: 100, y: 100, burst: 20, color: "#ff0", speed: 200, life: 0.5 }, 0);
// continuous
ps.emit({ x: 100, y: 100, rate: 10, color: "#f00" }, delta);
ps.update(delta);
ps.render(renderer);
```