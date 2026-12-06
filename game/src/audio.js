// The Last Lantern — audio.js
// One job: every sound the game makes, synthesised with WebAudio only.
// No audio files, no network — just oscillators, noise and envelopes.

export class SoundBank {
  constructor() {
    this.context = null;
    this.muted = false;
    this.master = null;
  }

  // The AudioContext is created on the first user gesture (a click), never
  // on load, so the browser never blocks it.
  ensureContext() {
    if (this.context) return this.context;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    this.context = new Ctor();
    this.master = this.context.createGain();
    this.master.gain.value = 0.5;
    this.master.connect(this.context.destination);
    return this.context;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master) this.master.gain.value = muted ? 0 : 0.5;
  }

  // A short blip: one oscillator, quick attack, quick decay.
  blip(freq, dur, type, volume) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start();
    osc.stop(ctx.currentTime + dur + 0.05);
  }

  // Filtered noise burst, for rain patter, thunder and the flint strike.
  noiseBurst(dur, filterFreq, volume) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Deterministic noise from a small seeded generator, not the
    // built-in unseeded source, so the sound bank never leaks
    // nondeterminism into the game.
    let s = 0x9e3779b9;
    for (let i = 0; i < len; i++) {
      s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0;
      data[i] = (((s ^ (s >>> 14)) >>> 0) / 4294967296) * 2 - 1;
      data[i] *= 1 - i / len;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFreq;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start();
  }

  click() {
    this.blip(660, 0.07, 'triangle', 0.25);
  }

  hover() {
    this.blip(880, 0.05, 'sine', 0.08);
  }

  chime() {
    this.blip(523, 0.4, 'sine', 0.2);
    setTimeout(() => this.blip(784, 0.5, 'sine', 0.18), 90);
  }

  // The flint strike: a bright crackle of high noise.
  spark() {
    this.noiseBurst(0.12, 6000, 0.35);
    this.blip(2200, 0.08, 'square', 0.1);
  }

  // Distant thunder: a long low rumble.
  thunder() {
    this.noiseBurst(1.4, 180, 0.5);
  }

  // The lamp lights: a rising arpeggio, warm and bright.
  lampArpeggio() {
    const notes = [392, 494, 587, 784, 988];
    notes.forEach((freq, i) => {
      setTimeout(() => this.blip(freq, 0.6, 'sine', 0.2), i * 110);
    });
  }

  purr() {
    this.blip(90, 0.5, 'sawtooth', 0.06);
  }
}
