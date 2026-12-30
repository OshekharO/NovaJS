import { Entity } from "./Entity.js";

interface RendererLike {
  fillRect(x: number, y: number, width: number, height: number, color: string): void;
}

export abstract class Scene {
  protected entities: Entity[] = [];

  private sortedEntities: Entity[] = [];
  private sortSignature = "";

  add(entity: Entity): Entity {
    this.entities.push(entity);
    this.sortSignature = ""; // force re-sort
    return entity;
  }

  remove(entity: Entity): void {
    this.entities = this.entities.filter((item) => item !== entity);
    this.sortSignature = ""; // force re-sort
  }

  /** Force the cached sort order to be recomputed on the next update/render. */
  invalidateSort(): void {
    this.sortSignature = "";
  }

  private sortSignatureOf(): string {
    // O(n) signature that changes whenever the sort order changes.
    let sig = "";
    for (const e of this.entities) {
      sig += e.layer;
      sig += ":";
      sig += e.z;
      sig += ",";
    }
    return sig;
  }

  private getSortedEntities(): Entity[] {
    const sig = this.sortSignatureOf();
    if (sig !== this.sortSignature) {
      this.sortedEntities = [...this.entities].sort(
        (a, b) => a.layer - b.layer || a.z - b.z
      );
      this.sortSignature = sig;
    }
    return this.sortedEntities;
  }

  // Lifecycle hooks
  create(): void {}
  onEnter(): void {}
  onExit(): void {}

  update(delta: number): void {
    for (const entity of this.getSortedEntities()) {
      entity.update(delta);
    }
  }

  render(renderer: RendererLike): void {
    for (const entity of this.getSortedEntities()) {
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
    this.sortedEntities = [];
    this.sortSignature = "";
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
