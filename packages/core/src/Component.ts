import type { Entity } from "./Entity.js";

export abstract class Component {
  entity!: Entity;
  enabled = true;

  onAttach(): void {}
  update(_delta: number): void {}
  onDestroy(): void {}
}
