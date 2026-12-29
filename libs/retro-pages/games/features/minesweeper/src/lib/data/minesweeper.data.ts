import { State } from '../types/minesweeper.interface';

export const FACES: Record<State, string> = {
  ready: ':)',
  playing: ':)',
  won: 'B)',
  lost: 'X(',
};

export const MESSAGES: Record<State, string> = {
  ready: 'Left button digs, right button (or F) plants a flag',
  playing: 'Careful, these are grandma’s potatoes!',
  won: 'VICTORY!!! Field cleared, potatoes saved!',
  lost: 'KA-BOOM!!! The potatoes are done. Click the face.',
};

export const SIZE = 9;

export const MINES = 10;
