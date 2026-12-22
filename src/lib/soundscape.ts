"use client";

// Self-contained Web Audio API soundscape:
// - Warm Japanese pentatonic lo-fi ambient loop (soft Rhodes-like chords + subtle vinyl warmth)
// - Satin ribbon unwrap sound
// - Wax seal & paper rustle sound

class SoundscapeEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private isPlayingMusic = false;
  private isMuted = false;
  private chordTimer: ReturnType<typeof setInterval> | null = null;
  private vinylNode: AudioBufferSourceNode | null = null;
  private chordStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 1;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.22;
      this.musicGain.connect(this.masterGain);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public startLofiMusic() {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain || this.isPlayingMusic) return;

    this.isPlayingMusic = true;
    this.startVinylTexture(ctx);
    this.playNextLofiChord();

    // Gentle 3.8s breathing chord cadence (~63 BPM lo-fi feel)
    this.chordTimer = setInterval(() => {
      if (this.isPlayingMusic && !this.isMuted) {
        this.playNextLofiChord();
      }
    }, 3800);
  }

  private startVinylTexture(ctx: AudioContext) {
    if (!this.musicGain || this.vinylNode) return;
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      // Very subtle warm crackle + soft pink-ish floor
      const crackle = Math.random() < 0.0018 ? (Math.random() - 0.5) * 0.25 : 0;
      data[i] = (Math.random() - 0.5) * 0.015 + crackle;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    filter.Q.value = 0.7;

    const gain = ctx.createGain();
    gain.gain.value = 0.18;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    noise.start();
    this.vinylNode = noise;
  }

  private playNextLofiChord() {
    const ctx = this.ctx;
    if (!ctx || !this.musicGain) return;

    // Warm Japanese-inspired pentatonic / maj7 / add9 voicings (Fmaj7 -> G6 -> Em7 -> Am9)
    const progressions: number[][] = [
      [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
      [196.0, 246.94, 293.66, 329.63, 440.0], // G6/9
      [164.81, 246.94, 293.66, 392.0, 493.88], // Em7
      [220.0, 261.63, 329.63, 392.0, 493.88], // Am9
    ];

    // Sparse delicate upper pentatonic melody notes
    const melodyNotes = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33];

    const chord = progressions[this.chordStep % progressions.length];
    const now = ctx.currentTime;

    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? "sine" : "triangle";
      // Subtle lo-fi pitch warmth
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 4, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(780, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + 3.5);

      const start = now + idx * 0.055;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.12 : 0.065, start + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 3.6);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain!);

      osc.start(start);
      osc.stop(start + 3.7);
    });

    // Soft bell-like pentatonic note midway through the bar
    const melFreq = melodyNotes[this.chordStep % melodyNotes.length];
    const melOsc = ctx.createOscillator();
    const melGain = ctx.createGain();
    const melStart = now + 1.5;

    melOsc.type = "sine";
    melOsc.frequency.setValueAtTime(melFreq, melStart);
    melGain.gain.setValueAtTime(0.0001, melStart);
    melGain.gain.linearRampToValueAtTime(0.045, melStart + 0.08);
    melGain.gain.exponentialRampToValueAtTime(0.0001, melStart + 2.1);

    melOsc.connect(melGain);
    melGain.connect(this.musicGain);
    melOsc.start(melStart);
    melOsc.stop(melStart + 2.2);

    this.chordStep += 1;
  }

  public playRibbonUnwrap() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;

    const now = ctx.currentTime;

    // Silky satin whoosh
    const bufferSize = Math.floor(ctx.sampleRate * 0.9);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.85);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);

    // Subtle golden sparkle chime
    [880, 1174.66].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      const t = now + 0.12 + i * 0.1;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      chimeGain.gain.setValueAtTime(0.0001, t);
      chimeGain.gain.linearRampToValueAtTime(0.04, t + 0.03);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(chimeGain);
      chimeGain.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.95);
    });
  }

  public playEnvelopeOpen() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;

    const now = ctx.currentTime;

    // Subtle wax seal pop
    const waxOsc = ctx.createOscillator();
    const waxGain = ctx.createGain();
    waxOsc.type = "triangle";
    waxOsc.frequency.setValueAtTime(220, now);
    waxOsc.frequency.exponentialRampToValueAtTime(85, now + 0.08);
    waxGain.gain.setValueAtTime(0.08, now);
    waxGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    waxOsc.connect(waxGain);
    waxGain.connect(this.masterGain);
    waxOsc.start(now);
    waxOsc.stop(now + 0.1);

    // Crisp paper rustle & letter slide
    const bufferSize = Math.floor(ctx.sampleRate * 0.75);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2200, now + 0.06);
    filter.frequency.exponentialRampToValueAtTime(900, now + 0.65);
    filter.Q.value = 1.1;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now + 0.06);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now + 0.06);
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : 1,
        this.ctx.currentTime,
        0.08
      );
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }
}

export const soundscape = new SoundscapeEngine();
