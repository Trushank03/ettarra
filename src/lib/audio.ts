/**
 * Procedural monsoon soundscape built with the Web Audio API.
 * Layers: rain bed, soft patter, gusting wind-swell, distant rumble,
 * random roof-drip pings and the occasional far-off thunder roll.
 * No audio files needed — nothing to download, loops forever.
 */
export class MonsoonEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sources: AudioScheduledSourceNode[] = [];
  private dropTimer: number | null = null;
  private thunderTimer: number | null = null;
  private suspendTimer: number | null = null;
  private white!: AudioBuffer;
  private brown!: AudioBuffer;
  running = false;

  private build() {
    const Ctor: typeof AudioContext =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctor();
    this.ctx = ctx;

    const len = ctx.sampleRate * 4;
    this.white = ctx.createBuffer(2, len, ctx.sampleRate);
    this.brown = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const w = this.white.getChannelData(c);
      const b = this.brown.getChannelData(c);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const r = Math.random() * 2 - 1;
        w[i] = r;
        last = (last + 0.02 * r) / 1.02;
        b[i] = last * 3.5;
      }
      // crossfade the loop seam so it never clicks
      const fade = 2000;
      for (let i = 0; i < fade; i++) {
        const t = i / fade;
        w[len - fade + i] = w[len - fade + i] * (1 - t) + w[i] * t;
        b[len - fade + i] = b[len - fade + i] * (1 - t) + b[i] * t;
      }
    }

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    const loop = (buf: AudioBuffer, offset: number) => {
      const s = ctx.createBufferSource();
      s.buffer = buf;
      s.loop = true;
      s.start(0, offset);
      this.sources.push(s);
      return s;
    };

    // rain bed
    const bed = ctx.createBiquadFilter();
    bed.type = "bandpass";
    bed.frequency.value = 1500;
    bed.Q.value = 0.45;
    const bedG = ctx.createGain();
    bedG.gain.value = 0.42;
    loop(this.white, 0).connect(bed);
    bed.connect(bedG);
    bedG.connect(this.master);

    // bright hiss of tiny drops
    const hiss = ctx.createBiquadFilter();
    hiss.type = "highpass";
    hiss.frequency.value = 5200;
    const hissG = ctx.createGain();
    hissG.gain.value = 0.07;
    loop(this.white, 1.3).connect(hiss);
    hiss.connect(hissG);
    hissG.connect(this.master);

    // warm patter body that swells like gusts
    const body = ctx.createBiquadFilter();
    body.type = "lowpass";
    body.frequency.value = 800;
    const bodyG = ctx.createGain();
    bodyG.gain.value = 0.2;
    loop(this.white, 2.1).connect(body);
    body.connect(bodyG);
    bodyG.connect(this.master);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    const lfoG = ctx.createGain();
    lfoG.gain.value = 0.09;
    lfo.connect(lfoG);
    lfoG.connect(bodyG.gain);
    lfo.start();
    this.sources.push(lfo);

    // low rumble
    const rum = ctx.createBiquadFilter();
    rum.type = "lowpass";
    rum.frequency.value = 170;
    const rumG = ctx.createGain();
    rumG.gain.value = 0.3;
    loop(this.brown, 0.7).connect(rum);
    rum.connect(rumG);
    rumG.connect(this.master);
  }

  private drip = () => {
    if (!this.ctx || !this.running) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const pan = ctx.createStereoPanner();
    const f = 900 + Math.random() * 2200;
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(f * 1.6, t + 0.03);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.03 + Math.random() * 0.035, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09 + Math.random() * 0.08);
    pan.pan.value = Math.random() * 2 - 1;
    osc.connect(g);
    g.connect(pan);
    pan.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.3);
    this.dropTimer = window.setTimeout(this.drip, 140 + Math.random() * 650);
  };

  private thunder = () => {
    if (!this.ctx || !this.running) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.brown;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.exponentialRampToValueAtTime(70, t + 6);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(1.1, t + 0.9);
    g.gain.exponentialRampToValueAtTime(0.5, t + 2.4);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 7);
    src.connect(lp);
    lp.connect(g);
    g.connect(this.master);
    src.start(t, Math.random() * 2);
    src.stop(t + 7.2);
    this.thunderTimer = window.setTimeout(this.thunder, 22000 + Math.random() * 28000);
  };

  async start() {
    if (!this.ctx) this.build();
    const ctx = this.ctx!;
    if (this.suspendTimer) window.clearTimeout(this.suspendTimer);
    if (ctx.state === "suspended") await ctx.resume();
    const t = ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(0.85, t + 3);
    if (!this.running) {
      this.running = true;
      this.drip();
      this.thunderTimer = window.setTimeout(this.thunder, 9000 + Math.random() * 9000);
    }
  }

  stop() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    this.running = false;
    if (this.dropTimer) window.clearTimeout(this.dropTimer);
    if (this.thunderTimer) window.clearTimeout(this.thunderTimer);
    const t = ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(0, t + 1.4);
    this.suspendTimer = window.setTimeout(() => {
      if (!this.running) ctx.suspend();
    }, 1600);
  }
}
