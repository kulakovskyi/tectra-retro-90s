export interface ChipTrack {
  title: string;
  bpm: number;
  lead: OscillatorType;
  chords: number[][];
  riff: (number | null)[];
  answer: (number | null)[];
  bass: string;
  kick: string;
  snare: string;
  hat: string;
}

export type HitName = 'kick' | 'snare' | 'hat' | 'bass' | 'meow' | 'modem' | 'high' | 'low';
