export class AudioPlayer {
  private ctx: AudioContext | null = null;
  private buffers = new Map<string, AudioBuffer>();

  private ensureCtx(): AudioContext {
    if (!this.ctx) this.ctx = new (window as any).AudioContext();
    return this.ctx as AudioContext;
  }

  async load(name: string, src: string): Promise<void> {
    const ctx = this.ensureCtx();
    const res = await fetch(src);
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
    gain.gain.value = volume;
    src.connect(gain).connect(ctx.destination);
    src.start();
  }

  has(name: string) { return this.buffers.has(name); }
}
