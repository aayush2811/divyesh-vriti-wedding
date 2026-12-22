// Pure Web Audio API Indian classical instrumental synthesizer
// Plays a soft, romantic Raag Bhupali / Yaman inspired Shehnai & Tanpura/Sitar ambiance
// Zero external URLs, instant offline playback, gentle fade-in / fade-out.

class WeddingAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private melodyTimer: number | null = null;
  private sitarTimer: number | null = null;
  private droneNodes: AudioNode[] = [];
  private stepIndex = 0;
  private sitarIndex = 0;

  // Raag Bhupali scale centered around Sa = D4 (293.66 Hz) — warm, auspicious wedding key
  private readonly melodyPattern: Array<{ freq: number; dur: number; gap: number; slideFrom?: number }> = [
    { freq: 293.66, dur: 1.4, gap: 1550 },                   // Sa
    { freq: 329.63, dur: 0.9, gap: 980, slideFrom: 293.66 }, // Re
    { freq: 369.99, dur: 1.6, gap: 1750, slideFrom: 329.63 },// Ga
    { freq: 440.00, dur: 1.2, gap: 1320, slideFrom: 369.99 },// Pa
    { freq: 369.99, dur: 0.85, gap: 950 },                   // Ga
    { freq: 329.63, dur: 1.5, gap: 1650, slideFrom: 369.99 },// Re
    { freq: 293.66, dur: 1.9, gap: 2250 },                   // Sa (rest)
    { freq: 369.99, dur: 1.0, gap: 1120 },                   // Ga
    { freq: 440.00, dur: 1.1, gap: 1200, slideFrom: 369.99 },// Pa
    { freq: 493.88, dur: 1.6, gap: 1780, slideFrom: 440.00 },// Dha
    { freq: 587.33, dur: 1.9, gap: 2100, slideFrom: 493.88 },// Sa'
    { freq: 493.88, dur: 0.95, gap: 1050 },                  // Dha
    { freq: 440.00, dur: 1.35, gap: 1480, slideFrom: 493.88 },// Pa
    { freq: 369.99, dur: 1.1, gap: 1200 },                   // Ga
    { freq: 329.63, dur: 0.9, gap: 980 },                    // Re
    { freq: 293.66, dur: 2.2, gap: 2600, slideFrom: 329.63 },// Sa (home)
  ];

  private readonly sitarArp = [
    146.83, 220.00, 293.66, 369.99, 440.00, 369.99, 293.66, 220.00,
    146.83, 246.94, 293.66, 329.63, 440.00, 493.88, 440.00, 329.63,
  ];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private startTanpuraDrone() {
    if (!this.ctx || !this.masterGain) return;
    this.stopDrone();

    // Warm D3 - A3 - D4 tanpura harmonics
    const droneFreqs = [
      { f: 146.83, g: 0.055, type: 'triangle' as OscillatorType },
      { f: 220.00, g: 0.032, type: 'sine' as OscillatorType },
      { f: 293.66, g: 0.025, type: 'sine' as OscillatorType },
      { f: 147.2, g: 0.018, type: 'sine' as OscillatorType }, // subtle beating shimmer
    ];

    const lpf = this.ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.value = 520;
    lpf.Q.value = 1.2;
    lpf.connect(this.masterGain);
    this.droneNodes.push(lpf);

    droneFreqs.forEach(({ f, g, type }) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = f;
      gain.gain.value = g;
      osc.connect(gain);
      gain.connect(lpf);
      osc.start();
      this.droneNodes.push(osc, gain);
    });
  }

  private stopDrone() {
    this.droneNodes.forEach((node) => {
      if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
        try {
          (node as OscillatorNode).stop();
        } catch {
          // ignore
        }
      }
      try {
        node.disconnect();
      } catch {
        // ignore
      }
    });
    this.droneNodes = [];
  }

  private playShehnaiNote(freq: number, dur: number, slideFrom?: number) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    // Dual slightly detuned oscillators for rich warm reed timbre
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc2.type = 'sawtooth';

    // Meend (authentic glide from previous note)
    if (slideFrom) {
      osc1.frequency.setValueAtTime(slideFrom, now);
      osc1.frequency.exponentialRampToValueAtTime(freq, now + Math.min(0.22, dur * 0.25));
      osc2.frequency.setValueAtTime(slideFrom * 1.003, now);
      osc2.frequency.exponentialRampToValueAtTime(freq * 1.003, now + Math.min(0.22, dur * 0.25));
    } else {
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 1.003, now);
    }

    // Gentle vibrato (gamak)
    const vib = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    vib.frequency.value = 5.2;
    vibGain.gain.setValueAtTime(0, now);
    vibGain.gain.linearRampToValueAtTime(freq * 0.008, now + dur * 0.4);
    vib.connect(vibGain);
    vibGain.connect(osc1.frequency);
    vibGain.connect(osc2.frequency);

    // Warm nasal resonant bandpass + lowpass smoothing
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(980, now);
    filter.frequency.linearRampToValueAtTime(1450, now + dur * 0.3);
    filter.frequency.linearRampToValueAtTime(820, now + dur);
    filter.Q.value = 2.1;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.068, now + 0.18);
    env.gain.setValueAtTime(0.062, now + Math.max(0.2, dur - 0.35));
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.25);

    const g2 = this.ctx.createGain();
    g2.gain.value = 0.26; // keep sawtooth subtle so it feels silky, not harsh

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    vib.start(now);

    const stopAt = now + dur + 0.3;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    vib.stop(stopAt);
  }

  private playSitarPluck(freq: number) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);

    // Sympathetic shimmer
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq * 3.1, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.1, now + 1.4);
    filter.Q.value = 3.2;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.036, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 1.9);
  }

  private scheduleMelody() {
    if (!this.isPlaying) return;
    const note = this.melodyPattern[this.stepIndex % this.melodyPattern.length];
    this.playShehnaiNote(note.freq, note.dur, note.slideFrom);
    this.stepIndex++;
    this.melodyTimer = window.setTimeout(() => this.scheduleMelody(), note.gap);
  }

  private scheduleSitar() {
    if (!this.isPlaying) return;
    const freq = this.sitarArp[this.sitarIndex % this.sitarArp.length];
    this.playSitarPluck(freq);
    this.sitarIndex++;
    this.sitarTimer = window.setTimeout(() => this.scheduleSitar(), 620);
  }

  public start(): void {
    if (this.isPlaying) return;
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.55, now + 1.4);

    this.startTanpuraDrone();
    this.scheduleMelody();
    this.scheduleSitar();
  }

  public stop(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.melodyTimer) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.sitarTimer) {
      window.clearTimeout(this.sitarTimer);
      this.sitarTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0, now + 0.5);
    }

    window.setTimeout(() => {
      if (!this.isPlaying) {
        this.stopDrone();
      }
    }, 550);
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const weddingAudio = new WeddingAudioEngine();

// Crisp chime/sparkle burst SFX when the wax seal breaks
export function playSealBreakChime(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = [587.33, 739.99, 880.00, 1174.66, 1479.98];

    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.055);
      gain.gain.setValueAtTime(0.0001, now + i * 0.055);
      gain.gain.linearRampToValueAtTime(0.075, now + i * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 1.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 1.25);
    });
  } catch {
    // ignore if audio unavailable
  }
}
