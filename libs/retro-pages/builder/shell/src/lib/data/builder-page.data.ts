import { PixelSpriteName } from '@ui-kit/pixel-sprite';
import { Site } from '../types/builder-page.interface';

export const BACKGROUNDS = [
  { label: 'Migraine', value: 'repeating-conic-gradient(#ff00ff 0 45deg, #00ffff 0 90deg)' },
  {
    label: 'Bumblebee',
    value: 'repeating-linear-gradient(45deg, #ffff00 0 20px, #000000 20px 40px)',
  },
  { label: 'Hot tomato', value: 'radial-gradient(circle, #ffff00, #ff0000)' },
  {
    label: 'Swamp disco',
    value: 'repeating-radial-gradient(circle, #00aa00 0 14px, #aa00aa 14px 28px)',
  },
  {
    label: 'Barber shop',
    value: 'repeating-linear-gradient(-45deg, #ff0000 0 18px, #ffffff 18px 36px, #0000ff 36px 54px)',
  },
  {
    label: 'Tablecloth',
    value: 'repeating-conic-gradient(#ffffff 0 25%, #ff6666 0 50%) 0 0 / 40px 40px',
  },
];

export const FONTS = [
  { label: 'Loud', value: 'Impact, sans-serif' },
  { label: 'Funny', value: "'Comic Sans MS', cursive" },
  { label: 'Robot', value: "'Courier New', monospace" },
  { label: 'Fancy', value: "'Brush Script MT', cursive" },
  { label: 'Lawyer', value: "'Times New Roman', serif" },
];

export const MASCOTS: { label: string; value: PixelSpriteName }[] = [
  { label: 'Skeleton', value: 'skull' },
  { label: 'Mittens', value: 'cat' },
  { label: 'Clown', value: 'joker' },
  { label: 'UFO', value: 'saucer' },
  { label: 'Iron', value: 'iron' },
  { label: 'Clipster', value: 'clip' },
  { label: 'Pigeon', value: 'pigeon' },
];

export const DRAFT: Site = {
  id: 0,
  title: 'My Awesome Page',
  text: 'Welcome to my page! Email me! Or do not!',
  background: 'repeating-conic-gradient(#ff00ff 0 45deg, #00ffff 0 90deg)',
  font: 'Impact, sans-serif',
  mascot: 'skull',
  fire: true,
  blink: true,
  construction: true,
};
