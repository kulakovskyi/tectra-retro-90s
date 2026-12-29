import { Injectable, signal } from '@angular/core';
import { CHIP_TRACKS } from '../data/chip-player.data';
import { ChipTrack, HitName } from '../types/chip-player.interface';

@Injectable()
export class ChipPlayerService {
  readonly playing = signal(false);
  readonly trackIndex = signal(0);
  readonly volume = signal(35);
  readonly tempo = signal(100);

  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private analyserNode: AnalyserNode | null = null;
  private modemGain: GainNode | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private step = 0;
  private nextTime = 0;

  get analyser(): AnalyserNode | null {
    return this.analyserNode;
  }

  play(index = this.trackIndex()): void {
    const context = this.ensureContext();
    this.trackIndex.set((index + CHIP_TRACKS.length) % CHIP_TRACKS.length);
    this.step = 0;
    this.nextTime = context.currentTime + 0.08;
    this.playing.set(true);
    if (!this.timer) {
      this.timer = setInterval(() => this.schedule(), 40);
    }
  }

  stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.playing.set(false);
  }

  setVolume(volume: number): void {
    this.volume.set(volume);
    this.master?.gain.setTargetAtTime(volume / 220, this.context?.currentTime ?? 0, 0.02);
  }

  beep(frequency = 880, duration = 0.12): void {
    const context = this.ensureContext();
    this.tone(frequency, context.currentTime, duration, 'square', 0.25);
  }

  notes(sequence: number[], step = 0.11, type: OscillatorType = 'square'): void {
    const context = this.ensureContext();
    sequence.forEach((midi, index) => {
      if (midi) {
        this.tone(this.frequency(midi), context.currentTime + index * step, step * 1.6, type, 0.3);
      }
    });
  }

  now(): number {
    return this.ensureContext().currentTime;
  }

  hit(name: HitName, time = this.now()): void {
    switch (name) {
      case 'kick':
        return this.kick(time);
      case 'snare':
        return this.hiss(time, 0.16, 1700, 0.6);
      case 'hat':
        return this.hiss(time, 0.05, 8000, 0.35);
      case 'bass':
        return this.tone(65, time, 0.22, 'triangle', 0.8);
      case 'high':
        return this.tone(659, time, 0.18, 'square', 0.22);
      case 'low':
        return this.tone(440, time, 0.18, 'square', 0.22);
      case 'modem':
        this.tone(1200, time, 0.08, 'square', 0.14);
        return this.tone(2100, time + 0.07, 0.1, 'square', 0.12);
      case 'meow':
        return this.meow(time);
    }
  }

  sing(midi: number, duration: number): void {
    const time = this.now();
    this.tone(this.frequency(midi), time, duration, 'sawtooth', 0.22);
    this.tone(this.frequency(midi + 12), time, duration * 0.7, 'sine', 0.2);
    this.tone(this.frequency(midi - 12), time, duration * 0.8, 'triangle', 0.3);
  }

  private meow(time: number): void {
    const context = this.context as AudioContext;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(480, time);
    oscillator.frequency.linearRampToValueAtTime(860, time + 0.1);
    oscillator.frequency.linearRampToValueAtTime(420, time + 0.32);
    gain.gain.setValueAtTime(0.01, time);
    gain.gain.linearRampToValueAtTime(0.25, time + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.34);
    oscillator.connect(gain).connect(this.master as GainNode);
    oscillator.start(time);
    oscillator.stop(time + 0.36);
  }

  crash(): void {
    const context = this.ensureContext();
    this.hiss(context.currentTime, 0.9, 400, 0.9);
    this.notes([45, 44, 43, 38], 0.14, 'sawtooth');
  }

  modem(): void {
    const context = this.ensureContext();
    this.stopModem();
    const gain = context.createGain();
    gain.gain.value = 0.35;
    gain.connect(this.master as GainNode);
    this.modemGain = gain;
    const start = context.currentTime + 0.05;
    const rows = [697, 770, 852, 941];
    const columns = [1209, 1336, 1477];
    for (let digit = 0; digit < 7; digit++) {
      const at = start + digit * 0.13;
      this.tone(rows[(digit * 3) % 4], at, 0.09, 'sine', 0.3, gain);
      this.tone(columns[(digit * 2) % 3], at, 0.09, 'sine', 0.3, gain);
    }
    this.tone(2100, start + 1.2, 0.7, 'sine', 0.25, gain);
    this.tone(1200, start + 2, 0.35, 'square', 0.12, gain);
    this.tone(2400, start + 2.2, 0.4, 'square', 0.1, gain);
    this.tone(980, start + 2.6, 0.3, 'sawtooth', 0.12, gain);
    this.hiss(start + 2.8, 2, 1800, 0.35, gain);
  }

  stopModem(): void {
    this.modemGain?.disconnect();
    this.modemGain = null;
  }

  private ensureContext(): AudioContext {
    if (!this.context) {
      const context = new AudioContext();
      this.context = context;
      this.master = context.createGain();
      this.master.gain.value = this.volume() / 220;
      this.analyserNode = context.createAnalyser();
      this.analyserNode.fftSize = 128;
      this.master.connect(this.analyserNode);
      this.analyserNode.connect(context.destination);
      this.noise = context.createBuffer(1, context.sampleRate, context.sampleRate);
      const samples = this.noise.getChannelData(0);
      for (let index = 0; index < samples.length; index++) {
        samples[index] = Math.random() * 2 - 1;
      }
    }
    void this.context.resume();
    return this.context;
  }

  private schedule(): void {
    const context = this.context;
    if (!context) {
      return;
    }
    if (this.nextTime < context.currentTime) {
      this.nextTime = context.currentTime + 0.05;
    }
    while (this.nextTime < context.currentTime + 0.15) {
      const track = CHIP_TRACKS[this.trackIndex()];
      const length = 60 / ((track.bpm * this.tempo()) / 100) / 4;
      this.playStep(track, this.nextTime, length);
      this.nextTime += length;
      this.step++;
    }
  }

  private playStep(track: ChipTrack, time: number, length: number): void {
    const position = this.step % 16;
    const bar = Math.floor(this.step / 16);
    const chord = track.chords[bar % track.chords.length];
    const note = (bar % 4 === 3 ? track.answer : track.riff)[position];
    if (note !== null) {
      const midi = chord[note % 3] + 12 * Math.floor(note / 3) + 12;
      this.tone(this.frequency(midi), time, length * 1.7, track.lead, 0.2);
      this.tone(this.frequency(midi) * 1.006, time, length * 1.4, track.lead, 0.09);
    }
    if (track.bass[position] === 'x') {
      this.tone(this.frequency(chord[0] - 12), time, length * 1.6, 'triangle', 0.5);
    }
    if (track.kick[position] === 'x') {
      this.kick(time);
    }
    if (track.snare[position] === 'x') {
      this.hiss(time, 0.14, 1700, 0.35);
    }
    if (track.hat[position] === 'x') {
      this.hiss(time, 0.04, 8000, 0.16);
    }
  }

  private frequency(midi: number): number {
    return 440 * 2 ** ((midi - 69) / 12);
  }

  private tone(
    frequency: number,
    time: number,
    duration: number,
    type: OscillatorType,
    level: number,
    target = this.master as GainNode,
  ): void {
    const context = this.context as AudioContext;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    oscillator.connect(gain).connect(target);
    oscillator.start(time);
    oscillator.stop(time + duration + 0.02);
  }

  private kick(time: number): void {
    const context = this.context as AudioContext;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.setValueAtTime(150, time);
    oscillator.frequency.exponentialRampToValueAtTime(42, time + 0.12);
    gain.gain.setValueAtTime(0.9, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
    oscillator.connect(gain).connect(this.master as GainNode);
    oscillator.start(time);
    oscillator.stop(time + 0.2);
  }

  private hiss(
    time: number,
    duration: number,
    frequency: number,
    level: number,
    target = this.master as GainNode,
  ): void {
    const context = this.context as AudioContext;
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = this.noise;
    source.loop = true;
    filter.type = 'bandpass';
    filter.frequency.value = frequency;
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    source.connect(filter).connect(gain).connect(target);
    source.start(time);
    source.stop(time + duration + 0.02);
  }
}
