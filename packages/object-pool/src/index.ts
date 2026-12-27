type Factory<T> = () => T;
type Reset<T> = (item: T) => void;

interface PoolOptions<T> {
  factory: Factory<T>;
  reset?: Reset<T>;
  maxSize?: number;
  preWarm?: number;
}

/**
 * A reusable object pool.
 *
 * Call `acquire()` to borrow an object and `release(item)` to return it.
 * Objects are reset via the `reset` callback before being handed out again.
 */
export class ObjectPool<T> {
  private available: T[] = [];
  private inUse = new Set<T>();
  private readonly factory: Factory<T>;
  private readonly reset?: Reset<T>;
  private readonly maxSize: number;
  private created = 0;

  constructor(options: PoolOptions<T>) {
    this.factory = options.factory;
    this.reset = options.reset;
    this.maxSize = options.maxSize ?? Infinity;

    for (let i = 0; i < (options.preWarm ?? 0); i++) {
      this.available.push(this.factory());
      this.created++;
    }
  }

  acquire(): T {
    let item: T | undefined;
    while (this.available.length > 0) {
      item = this.available.pop();
      if (item !== undefined) break;
      item = undefined;
    }

    if (item === undefined) {
      if (this.inUse.size >= this.maxSize) {
        throw new Error("NovaJS: object pool exhausted (maxSize reached).");
      }
      item = this.factory();
      this.created++;
    }

    this.inUse.add(item);
    return item;
  }

  release(item: T): void {
    if (!this.inUse.has(item)) return;
    this.inUse.delete(item);
    this.reset?.(item);
    this.available.push(item);
  }

  releaseAll(): void {
    for (const item of this.inUse) {
      this.reset?.(item);
      this.available.push(item);
    }
    this.inUse.clear();
  }

  get size(): number {
    return this.available.length + this.inUse.size;
  }

  get availableSize(): number {
    return this.available.length;
  }

  get inUseSize(): number {
    return this.inUse.size;
  }

  clear(): void {
    this.available = [];
    this.inUse.clear();
    this.created = 0;
  }
}
