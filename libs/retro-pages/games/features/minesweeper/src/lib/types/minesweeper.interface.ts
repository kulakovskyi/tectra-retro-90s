export interface Cell {
  mine: boolean;
  open: boolean;
  flag: boolean;
  near: number;
}

export type State = 'ready' | 'playing' | 'won' | 'lost';
