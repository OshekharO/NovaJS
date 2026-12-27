/**
 * Typed EventEmitter. When no event map is provided, events are untyped
 * strings with `unknown[]` args (backward compatible).
 *
 * ```ts
 * interface MyEvents {
 *   "player:died": [id: string];
 * }
 * const bus = new EventEmitter<MyEvents>();
 * bus.on("player:died", (id) => console.log(id));
 * ```
 */
export type Handler<TArgs extends unknown[] = unknown[]> = (...args: TArgs) => void;

export type EventMap = Record<string, unknown[]>;

export class EventEmitter<T extends EventMap = EventMap> {
  private listeners = new Map<keyof T, Set<Handler>>();

  on<E extends keyof T>(event: E, handler: Handler<T[E]>): () => void {
    const key = event as keyof T;
    if (!this.listeners.has(key)) this.listeners.set(key, new Set());
    this.listeners.get(key)!.add(handler as Handler);
    return () => this.off(event, handler);
  }

  off<E extends keyof T>(event: E, handler: Handler<T[E]>): void {
    this.listeners.get(event as keyof T)?.delete(handler as Handler);
  }

  emit<E extends keyof T>(event: E, ...args: T[E]): void {
    for (const handler of this.listeners.get(event as keyof T) ?? []) {
      handler(...args);
    }
  }

  once<E extends keyof T>(event: E, handler: Handler<T[E]>): void {
    const off = this.on(event, (...args: T[E]) => {
      off();
      handler(...args);
    });
  }
}

export interface IEventEmitter {
  on(event: string, handler: (...args: any[]) => void): () => void;
  off(event: string, handler: (...args: any[]) => void): void;
  emit(event: string, ...args: any[]): void;
  once(event: string, handler: (...args: any[]) => void): void;
}
