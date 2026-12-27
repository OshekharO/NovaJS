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

  // Lifecycle hooks
  create(): void {}
  onEnter(): void {}
  onExit(): void {}

  update(delta: number): void {
    for (const entity of [...this.entities].sort((a, b) => a.layer - b.layer || a.z - b.z)) {
      entity.update(delta);
    }
  }

  render(renderer: RendererLike): void {
    for (const entity of [...this.entities].sort((a, b) => a.layer - b.layer || a.z - b.z)) {
      entity.render(renderer);
    }
  }

  get entityCount(): number {
    return this.entities.length;
  }

  destroy(): void {
    for (const entity of this.entities) {
      entity.destroy();
    }
    this.entities = [];
  }

  toJSON(): { entities: ReturnType<Entity["toJSON"]>[] } {
    return { entities: this.entities.map((e) => e.toJSON()) };
  }

  loadFromJSON(data: { entities?: any[] }): void {
    this.entities = [];
    for (const e of data.entities ?? []) {
      this.add(Entity.fromJSON(e));
    }
  }
}
