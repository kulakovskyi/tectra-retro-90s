import { TrailMode } from '@retro-pages/desktop/cursor-trail';
import { SiteBadge, SiteOption, VacancySticker } from '../types/shell.interface';

export const ENTERED_KEY = 'retro-90s:entered';

export const DEFAULT_WALLPAPER = 'space';

export const IDLE_LIMIT = 90000;

export const SURPRISE_INTERVAL = 75000;

export const WALLPAPERS: SiteOption[] = [
  { label: 'Outer space', value: 'space' },
  { label: 'Acid', value: 'acid' },
  { label: 'Grandma’s rug', value: 'carpet' },
  { label: 'Leopard', value: 'leopard' },
  { label: 'Cubes', value: 'cubes' },
  { label: 'Smileys', value: 'smiles' },
  { label: 'Bricks', value: 'brick' },
];

export const ENCODINGS: SiteOption[] = [
  { label: 'English', value: 'plain' },
  { label: 'H4CK3R', value: 'leet' },
  { label: 'Australian', value: 'flip' },
  { label: 'sPoNgE', value: 'sponge' },
  { label: 'Secret agent', value: 'rot' },
  { label: 'N vwls', value: 'vowels' },
  { label: 'Backwards', value: 'mirror' },
  { label: 'Mittens', value: 'cat' },
];

export const TRAILS: SiteOption<TrailMode>[] = [
  { label: 'Stars', value: 'stars' },
  { label: 'Hearts', value: 'hearts' },
  { label: 'Letter snake', value: 'snake' },
  { label: 'Boring', value: 'none' },
];

export const PAPER_COLORS = ['#ffff99', '#00ff00', '#ff99ff', '#00ffff'];

export const SITE_BADGES: SiteBadge[] = [
  { text: 'MADE WITH NOTEPAD', background: '#000080', color: '#ffffff' },
  { text: 'VIRUS FREE*', background: '#ff0000', color: '#ffff00' },
  { text: '800 × 600 4EVER', background: '#00ff00', color: '#000000' },
  { text: 'NETCRATE NOW!', background: '#008080', color: '#ffff00' },
  { text: '100% TECTRA', background: '#ff00ff', color: '#ffffff' },
  { text: 'APPROVED BY MITTENS', background: '#ff9900', color: '#000000' },
  { text: 'Y2K? NEVER HEARD OF IT', background: '#000000', color: '#00ff00' },
];

export const VACANCIES: VacancySticker[] = [
  { text: 'YOUR AD COULD BE HERE', sprite: 'skull', color: '#00ffff', tilt: -4 },
  { text: 'BUT HERE IS A CAT. CHEAT: MITTENS', sprite: 'cat', color: '#ffff00', tilt: 5 },
  { text: 'LOST FLOPPY. BLUE. CALL DAVE', sprite: 'disk', color: '#ffffff', tilt: 3 },
  { text: 'CORNER OF SITE FOR RENT. CHEAP', sprite: 'house', color: '#99ff00', tilt: -6 },
  { text: 'I CATCH IRONS. TYPE: IRON', sprite: 'iron', color: '#ff99ff', tilt: 4 },
  { text: 'POST NO BILLS!!!', sprite: 'joker', color: '#ff9900', tilt: -3 },
  { text: 'MY OTHER SITE IS ALSO BAD', sprite: 'computer', color: '#ccccff', tilt: 5 },
  { text: 'HONK IF YOU LOVE MIDI', sprite: 'note', color: '#ffcc00', tilt: -5 },
  { text: 'FREE FIRE. TAKE SOME', sprite: 'worker', color: '#ff9999', tilt: 2 },
  { text: 'WANTED: SECOND LEFT SOCK', sprite: 'shirt', color: '#99ffcc', tilt: -4 },
  { text: 'THIS SIGN IS OUT OF ORDER', sprite: 'form', color: '#ffffff', tilt: 9 },
  { text: 'BEWARE OF THE CAT. HE KNOWS', sprite: 'cat', color: '#ff66ff', tilt: -2 },
  { text: 'I BRAKE FOR FLOPPIES', sprite: 'disk', color: '#ffff66', tilt: 3 },
  { text: 'ASK ME ABOUT MY RUG', sprite: 'smile', color: '#66ccff', tilt: -6 },
  { text: 'LOST: ALL MY FREE TIME', sprite: 'pad', color: '#ccff33', tilt: 4 },
  { text: 'YOU SCROLLED THIS FAR. WHY', sprite: 'saucer', color: '#cc99ff', tilt: -3 },
];
