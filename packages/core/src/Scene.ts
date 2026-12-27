import { Entity } from "./Entity.js";

interface RendererLike {
  fillRect(x: number, y: number, width: number, height: number, color: string): void;
}

export abstract class Scene {
  protected entities: Entity[] = [];

  add(entity: Entity): Entity {
    this.entities.push(entity);
    return entity;
  }

  remove(entity: Entity): void {
    this.entities = this.entities.filter((item) => item !== entity);
  }

  create(): void {}

  update(delta: number): void {
    for (const entity of [...this.entities].sort((a, b) => a.z - b.z)) {
      entity.update(delta);
    }
  }

  render(renderer: RendererLike): void {
    for (const entity of [...this.entities].sort((a, b) => a.z - b.z)) {
      entity.render(renderer);
    }
  }

  destroy(): void {
    for (const entity of this.entities) {
      entity.destroy();
    }
    this.entities = [];
  }
}
