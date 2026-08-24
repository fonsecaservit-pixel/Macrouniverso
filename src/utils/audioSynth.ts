// Web Audio API Ambient Space Music Synthesizer & Speech Driver

class CosmicSoundEngine {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private isPlayingMusic: boolean = false;
  private isMuted: boolean = false;
  private volume: number = 0.35;
  private intervals: number[] = [];
  private oscillators: (OscillatorNode | AudioNode)[] = [];

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(0.5, this.ctx.currentTime);
      this.musicGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.1);
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime, 0.05);
    }
    return this.isMuted;
  }

  public startSpaceAmbientMusic() {
    if (this.isPlayingMusic) return;
    this.initContext();
    if (!this.ctx || !this.musicGain) return;

    this.isPlayingMusic = true;

    // 1. Deep Sub-bass drone (Root: D / 73.4Hz or A / 55Hz)
    const subOsc = this.ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note

    const subFilter = this.ctx.createBiquadFilter();
    subFilter.type = 'lowpass';
    subFilter.frequency.setValueAtTime(110, this.ctx.currentTime);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.3, this.ctx.currentTime);

    subOsc.connect(subFilter);
    subFilter.connect(subGain);
    subGain.connect(this.musicGain);
    subOsc.start();
    this.oscillators.push(subOsc);

    // 2. Warm Slow-attack Atmospheric Pad (Chords: A minor 9 -> F maj 7 -> D min 9)
    const padFrequencies = [220, 261.63, 329.63, 392.0]; // A3, C4, E4, G4 (Am7)
    padFrequencies.forEach((freq, idx) => {
      if (!this.ctx || !this.musicGain) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450 + idx * 80, this.ctx.currentTime);
      filter.Q.setValueAtTime(2, this.ctx.currentTime);

      // LFO for slow breathing filter sweep
      const lfo = this.ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.12 + idx * 0.03, this.ctx.currentTime); // very slow 8-second cycle
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(120, this.ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      this.oscillators.push(lfo);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      osc.start();
      this.oscillators.push(osc);
    });

    // 3. Cosmic Chime Pulse Arpeggiator (slow ambient sparkle)
    const notes = [440, 523.25, 659.25, 783.99, 880, 1046.5];
    const arpegTimer = window.setInterval(() => {
      if (!this.ctx || !this.musicGain || !this.isPlayingMusic) return;
      const note = notes[Math.floor(Math.random() * notes.length)];
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 2.5);

      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 2.6);
    }, 2800);

    this.intervals.push(arpegTimer);
  }

  public stopMusic() {
    this.isPlayingMusic = false;
    this.intervals.forEach((id) => clearInterval(id));
    this.intervals = [];

    this.oscillators.forEach((osc) => {
      try {
        if ('stop' in osc && typeof osc.stop === 'function') {
          osc.stop();
        }
        osc.disconnect();
      } catch {
        // ignore
      }
    });
    this.oscillators = [];
  }

  // Play subtle sound effect on interactive events
  public playCelestialChime(frequency: number = 520) {
    this.initContext();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    try {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(frequency * 1.5, this.ctx.currentTime + 0.4);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.6);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.65);
    } catch {
      // ignore
    }
  }
}

export const cosmicSoundEngine = new CosmicSoundEngine();

// Speech Synthesis Helper with Distinct Character Voice Settings
export class CosmicVoiceSynthesizer {
  private static voices: SpeechSynthesisVoice[] = [];

  public static init() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const updateVoices = () => {
      this.voices = window.speechSynthesis.getVoices();
    };
    updateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }

  public static speakDialogue(
    text: string, 
    speaker: 'narrador' | 'guia', 
    playbackSpeed: number = 1.0,
    onStart?: () => void,
    onEnd?: () => void,
    onError?: (err: unknown) => void
  ): SpeechSynthesisUtterance | null {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      if (onEnd) setTimeout(onEnd, 3000);
      return null;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';

    // Find best matching Spanish voices
    const spanishVoices = this.voices.filter((v) => v.lang.startsWith('es'));

    if (speaker === 'narrador') {
      // Deep, resonant, academic voice
      utterance.pitch = 0.88;
      utterance.rate = 0.96 * playbackSpeed;
      if (spanishVoices.length > 0) {
        // Try finding a male or standard voice
        const maleVoice = spanishVoices.find((v) => 
          v.name.toLowerCase().includes('jorge') || 
          v.name.toLowerCase().includes('pablo') ||
          v.name.toLowerCase().includes('diego') ||
          v.name.toLowerCase().includes('raul') ||
          v.name.toLowerCase().includes('male')
        );
        utterance.voice = maleVoice || spanishVoices[0];
      }
    } else {
      // Guía de navegación: Bright, energetic, dynamic voice
      utterance.pitch = 1.18;
      utterance.rate = 1.04 * playbackSpeed;
      if (spanishVoices.length > 0) {
        // Try finding a female or secondary voice
        const femaleVoice = spanishVoices.find((v) => 
          v.name.toLowerCase().includes('monica') || 
          v.name.toLowerCase().includes('lucia') ||
          v.name.toLowerCase().includes('helena') ||
          v.name.toLowerCase().includes('female') ||
          (v !== spanishVoices[0])
        );
        utterance.voice = femaleVoice || spanishVoices[spanishVoices.length - 1];
      }
    }

    utterance.onstart = () => {
      if (onStart) onStart();
    };

    utterance.onend = () => {
      if (onEnd) onEnd();
    };

    utterance.onerror = (e) => {
      if (onError) onError(e);
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
    return utterance;
  }

  public static stop() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  public static pause() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.pause();
    }
  }

  public static resume() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.resume();
    }
  }
}
