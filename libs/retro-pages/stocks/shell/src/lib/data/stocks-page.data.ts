import { Good } from '../types/stocks-page.interface';

export const GOODS: Good[] = [
  { id: 'FLPY', name: 'Floppies', sprite: 'disk', wild: 3 },
  { id: 'MEOW', name: 'Meows', sprite: 'cat', wild: 6 },
  { id: 'IRON', name: 'Irons', sprite: 'iron', wild: 9 },
];

export const EVENTS: [string, string, number][] = [
  ['Mittens knocked over the MEOW warehouse!', 'MEOW', -18],
  ['Scientists confirm: meows are good for you!', 'MEOW', 20],
  ['Dave found his floppy. Panic at FLPY!', 'FLPY', -14],
  ['Homework due tomorrow! Everyone needs FLPY!', 'FLPY', 16],
  ['An IRON flew into the exchange!', 'IRON', -22],
  ['Wrinkled shirts are out of fashion! IRON soars!', 'IRON', 25],
  ['Grandma bought everything. Everything!', 'FLPY', 12],
  ['The exchange is closed for a nap. It is open again.', 'MEOW', 3],
];

export const HISTORY = 30;
