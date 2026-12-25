// Background music player for /assets/wedding-music.mp3
// Triggered on user tap (seal break or music toggle) for 100% iOS Safari & Android compatibility.

class WeddingAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      this.audio = new Audio('/assets/wedding-music.mp3');
      this.audio.loop = true;
      this.audio.preload = 'auto';
      this.audio.volume = 0.65;
    }
    return this.audio;
  }

  public start(): boolean {
    const el = this.ensureAudio();
    this.isPlaying = true;
    el.play().catch(() => {
      this.isPlaying = false;
    });
    return this.isPlaying;
  }

  public stop(): void {
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const weddingAudio = new WeddingAudioEngine();

export function playSealBreakChime(): void {
  // Handled by the main background music track on seal tap
}
