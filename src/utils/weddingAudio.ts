// Background music player for /assets/wedding-music.mp3
// Attempts autoplay on load and automatically starts on the first valid user gesture
// (seal tap, touchend, or click) if the browser blocks unmuted autoplay.

type PlayStateListener = (isPlaying: boolean) => void;

class WeddingAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private userMuted = false;
  private listeners = new Set<PlayStateListener>();

  private notify(): void {
    this.listeners.forEach((cb) => cb(this.isPlaying));
  }

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const el = new Audio('/assets/wedding-music.mp3');
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.65;
      el.addEventListener('play', () => {
        this.isPlaying = true;
        this.notify();
      });
      el.addEventListener('pause', () => {
        this.isPlaying = false;
        this.notify();
      });
      this.audio = el;
    }
    return this.audio;
  }

  public subscribe(listener: PlayStateListener): () => void {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public async start(): Promise<boolean> {
    this.userMuted = false;
    const el = this.ensureAudio();
    if (!el.paused) {
      this.isPlaying = true;
      this.notify();
      return true;
    }
    try {
      await el.play();
      this.isPlaying = !el.paused;
      this.notify();
      return this.isPlaying;
    } catch {
      this.isPlaying = !el.paused;
      this.notify();
      return this.isPlaying;
    }
  }

  public async tryAutoStart(): Promise<boolean> {
    if (this.userMuted) return false;
    const el = this.ensureAudio();
    if (!el.paused) {
      this.isPlaying = true;
      this.notify();
      return true;
    }
    try {
      await el.play();
      this.isPlaying = !el.paused;
      this.notify();
      return this.isPlaying;
    } catch {
      return false;
    }
  }

  public stop(): void {
    this.userMuted = true;
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    this.isPlaying = false;
    this.notify();
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public isUserMuted(): boolean {
    return this.userMuted;
  }
}

export const weddingAudio = new WeddingAudioEngine();

export function playSealBreakChime(): void {
  // Handled by the main background music track on seal tap
}
