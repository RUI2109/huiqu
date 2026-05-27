/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private rainNode: AudioBufferSourceNode | null = null;
  private rainFilter: BiquadFilterNode | null = null;
  private rainGain: GainNode | null = null;
  private heartbeatTimer: number | null = null;
  private masterGain: GainNode | null = null;
  
  private isMuted: boolean = false;
  private heartBpm: number = 60;
  private rainIntensity: "none" | "light" | "heavy" = "none";

  constructor() {
    // Lazy initialized on user click to comply with chrome policies
  }

  public init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.4, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Start rain synthesis background loop
      this.setupRainSource();
      this.startHeartbeatLoop();
    } catch (e) {
      console.warn("Failed to initialize Web Audio API", e);
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.linearRampToValueAtTime(
        muted ? 0 : 0.4,
        this.ctx.currentTime + 0.1
      );
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  private setupRainSource() {
    if (!this.ctx || !this.masterGain) return;

    // Generate white noise buffer
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    this.rainNode = this.ctx.createBufferSource();
    this.rainNode.buffer = noiseBuffer;
    this.rainNode.loop = true;

    // Lowpass filter to shape rain noise
    this.rainFilter = this.ctx.createBiquadFilter();
    this.rainFilter.type = "lowpass";
    this.rainFilter.frequency.setValueAtTime(800, this.ctx.currentTime); // default light rain filter
    this.rainFilter.Q.setValueAtTime(1, this.ctx.currentTime);

    // Rain gain
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.setValueAtTime(0, this.ctx.currentTime); // start silent

    // Connect
    this.rainNode.connect(this.rainFilter);
    this.rainFilter.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);

    this.rainNode.start();
    this.updateRainIntensity();
  }

  public setRain(intensity: "none" | "light" | "heavy") {
    this.rainIntensity = intensity;
    this.updateRainIntensity();
  }

  private updateRainIntensity() {
    if (!this.ctx || !this.rainGain || !this.rainFilter) return;

    const t = this.ctx.currentTime;
    if (this.rainIntensity === "none") {
      this.rainGain.gain.linearRampToValueAtTime(0, t + 1.5);
    } else if (this.rainIntensity === "light") {
      this.rainFilter.frequency.linearRampToValueAtTime(600, t + 1.0);
      this.rainGain.gain.linearRampToValueAtTime(0.08, t + 1.5);
    } else { // heavy
      this.rainFilter.frequency.linearRampToValueAtTime(1200, t + 1.0);
      this.rainGain.gain.linearRampToValueAtTime(0.25, t + 1.5);
    }
  }

  public setBpm(bpm: number) {
    // Speed of heart beat rises with mental stress + risk
    this.heartBpm = Math.max(50, Math.min(130, bpm));
  }

  private startHeartbeatLoop() {
    const run = () => {
      if (this.ctx && this.masterGain && !this.isMuted) {
        // Trigger heartbeat thump
        this.triggerHeartbeat();
      }
      const intervalMs = (60 / this.heartBpm) * 1000;
      this.heartbeatTimer = window.setTimeout(run, intervalMs);
    };
    run();
  }

  private triggerHeartbeat() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // Double thump effect of heart: lub-dub
    this.playThump(t, 0.25, 55); // first thump (lub)
    this.playThump(t + 0.22, 0.20, 52); // second thump (dub)
  }

  private playThump(startTime: number, volume: number, freq: number) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    // Pitch drop
    osc.frequency.exponentialRampToValueAtTime(30, startTime + 0.15);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.18);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + 0.25);
  }

  public playClick() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(600, t);
    osc.frequency.exponentialRampToValueAtTime(100, t + 0.03);

    gain.gain.setValueAtTime(0.015, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.04);
  }

  public playTransition() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const t = this.ctx.currentTime;

    // Deep atmospheric bass boom / pad chord
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const droneGain = this.ctx.createGain();

    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(80, t);
    osc1.frequency.exponentialRampToValueAtTime(40, t + 1.2);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(120, t);
    osc2.frequency.exponentialRampToValueAtTime(60, t + 1.2);

    // Filter out some highs
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(200, t);
    filter.frequency.exponentialRampToValueAtTime(80, t + 1.0);

    droneGain.gain.setValueAtTime(0, t);
    droneGain.gain.linearRampToValueAtTime(0.18, t + 0.08);
    droneGain.gain.exponentialRampToValueAtTime(0.001, t + 1.5);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(droneGain);
    droneGain.connect(this.masterGain);

    osc1.start(t);
    osc1.stop(t + 1.6);
    osc2.start(t);
    osc2.stop(t + 1.6);
  }

  public stopAll() {
    if (this.heartbeatTimer) {
      clearTimeout(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    try {
      if (this.rainNode) {
        this.rainNode.disconnect();
        this.rainNode = null;
      }
    } catch(e){}
    this.ctx = null;
  }
}

// Singleton instances for easy access
export const sound = new SoundEngine();
