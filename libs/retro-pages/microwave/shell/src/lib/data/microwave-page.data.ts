import { Snack } from '../types/microwave-page.interface';

export const SNACKS: Snack[] = [
  {
    name: 'Floppy',
    sprite: 'disk',
    perfect: [12, 25],
    cold: 'Lukewarm floppy. The homework is still on it, sadly.',
    good: 'Golden brown. It now holds 1.45 MB.',
    boom: 'It melted into a coaster. Dave must never know.',
  },
  {
    name: 'Modem',
    sprite: 'computer',
    perfect: [20, 35],
    cold: 'The modem hums politely.',
    good: 'You are now connected at 56K! To the kitchen.',
    boom: 'It screamed at 2400 baud and exploded.',
  },
  {
    name: 'Iron',
    sprite: 'iron',
    perfect: [1, 4],
    cold: 'Nothing happened. Suspicious.',
    good: 'A tiny lightning. Very pretty.',
    boom: 'METAL! IN A MICROWAVE! The iron flew out through the wall.',
  },
  {
    name: 'Fish',
    sprite: 'fish',
    perfect: [25, 40],
    cold: 'The fish is offended and slightly warm.',
    good: 'Dinner! The whole office hates you.',
    boom: 'The smell reached Florida.',
  },
  {
    name: 'Mixtape',
    sprite: 'tape',
    perfect: [8, 16],
    cold: 'Side A is a bit softer now.',
    good: 'Every song became a slow dance.',
    boom: 'It is all one long song now. A sad one.',
  },
  {
    name: 'Mittens',
    sprite: 'cat',
    perfect: [0, 0],
    cold: '',
    good: '',
    boom: '',
  },
];
