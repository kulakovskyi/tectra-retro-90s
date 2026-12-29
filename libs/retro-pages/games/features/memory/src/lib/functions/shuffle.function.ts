import { FACES } from '../data/memory.data';
import { Card } from '../types/memory.interface';

export function shuffle(): Card[] {
  const cards = [...FACES, ...FACES].map((face, id) => ({ id, face, found: false }));
  for (let index = cards.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[other]] = [cards[other], cards[index]];
  }
  return cards;
}
