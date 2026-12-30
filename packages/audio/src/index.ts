export class AudioPlayer {
  private ctx: AudioContext | null = null;
  private buffers = new Map<string, AudioBuffer>();

  private ensureCtx(): AudioContext {
    if (!this.ctx) {
      const Ctor = (typeof window !== "undefined" ? (window as any).AudioContext : (globalThis as any).AudioContext);
      if (!Ctor) throw new Error("AudioPlayer: AudioContext is not available in this environment.");
      this.ctx = new Ctor();
    }
    return this.ctx as AudioContext;
  }

  async load(name: string, src: string): Promise<void> {
    const ctx = this.ensureCtx();
    const res = await fetch(src);
    if (!res.ok) throw new Error(`AudioPlayer: failed to load "${src}" (${res.status}).`);
    const arr = await res.arrayBuffer();
    const buf = await ctx.decodeAudioData(arr);
    this.buffers.set(name, buf);
  }

  play(name: string, volume = 1): void {
    const buf = this.buffers.get(name);
    if (!buf) return;
    const ctx = this.ensureCtx();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const gain = ctx.createGain();
    gain.gain.value = Math.max(0, Math.min(1, volume));
    src.connect(gain).connect(ctx.destination);
    src.start();
  }

  has(name: string) { return this.buffers.has(name); }
}
