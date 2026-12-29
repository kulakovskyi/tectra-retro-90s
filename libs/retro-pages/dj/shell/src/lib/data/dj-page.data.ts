import { HitName } from '@retro-pages/shared/audio';

export const ROWS: { id: HitName; label: string; color: string }[] = [
  { id: 'kick', label: 'BOOM', color: '#ff0000' },
  { id: 'snare', label: 'CLAP', color: '#ff9900' },
  { id: 'hat', label: 'TSS', color: '#ffff00' },
  { id: 'bass', label: 'BASS', color: '#00ff00' },
  { id: 'meow', label: 'MEOW', color: '#00ffff' },
  { id: 'modem', label: 'MODEM', color: '#6699ff' },
  { id: 'low', label: 'BEEP', color: '#cc66ff' },
  { id: 'high', label: 'BLEEP', color: '#ff66cc' },
];

export const STEPS = 16;

export const PRESETS: Record<string, string[]> = {
  euro: [
    'x...x...x...x...',
    '....x.......x...',
    '..x...x...x...x.',
    '..x...x...x...x.',
    '...............x',
    '........x.......',
    'x..x..x.........',
    '........x..x..x.',
  ],
  cats: [
    'x.......x.......',
    '....x.......x..x',
    'x.x.x.x.x.x.x.x.',
    'x...x...x...x...',
    '..x..x....x..xx.',
    '................',
    '................',
    'x.......x.......',
  ],
  modem: [
    'x...x...x...x...',
    '........x.......',
    'xxxxxxxxxxxxxxxx',
    'x..x..x.x..x..x.',
    '................',
    'x.xx.x.xx.xx.x.x',
    '....x.......x...',
    '................',
  ],
};
