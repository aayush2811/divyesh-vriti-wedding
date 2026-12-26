// Background music player for /assets/wedding-music.mp3
// Attempts autoplay on load and automatically starts on the first user gesture
// (seal tap, touch, or click) if the browser blocks unmuted autoplay.

class WeddingAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private userMuted = false;

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      this.audio = new Audio('/assets/wedding-music.mp3');
      this.audio.loop = true;
      this.audio.preload = 'auto';
      this.audio.volume = 0.65;
    }
    return this.audio;
  }

  public async start(): Promise<boolean> {
    this.userMuted = false;
    const el = this.ensureAudio();
    try {
      await el.play();
      this.isPlaying = true;
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  public async tryAutoStart(): Promise<boolean> {
    if (this.userMuted) return false;
    if (this.isPlaying && this.audio && !this.audio.paused) return true;
    const el = this.ensureAudio();
    try {
      await el.play();
      this.isPlaying = true;
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  public stop(): void {
    this.userMuted = true;
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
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
