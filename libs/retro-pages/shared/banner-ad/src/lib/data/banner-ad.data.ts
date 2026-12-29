import { Banner } from '../types/banner-ad.interface';

export const BANNERS: Banner[] = [
  {
    title: 'ENLARGE YOUR... MONITOR!',
    text: 'From 14" to 15" overnight! Free magnifier included!',
    sprite: 'computer',
    background: 'repeating-linear-gradient(90deg, #ffff00 0 20px, #ff9900 20px 40px)',
    color: '#cc0000',
    reply: 'Magnifiers are sold out. Please sit closer to the screen.',
  },
  {
    title: 'SHOCK! CAT LEARNS TO CODE',
    text: 'Scientists panic, dogs are jealous',
    sprite: 'cat',
    background: 'linear-gradient(90deg, #ff00ff, #00ffff)',
    color: '#000080',
    reply: 'The cat wrote FOR i = MEOW TO 9 and fell asleep.',
  },
  {
    title: 'FREE SKELETONS',
    text: 'Take two, get the closet half price!',
    sprite: 'skull',
    background: '#000000',
    color: '#00ff00',
    reply: 'Your skeleton is on its way. It rattles a bit.',
  },
  {
    title: 'FLYING IRONS WHOLESALE',
    text: 'They iron by themselves! Sometimes curtains. Sometimes neighbors.',
    sprite: 'iron',
    background: 'repeating-linear-gradient(45deg, #00ff00 0 16px, #00cc66 16px 32px)',
    color: '#990099',
    reply: 'The iron took off without you. Check the neighbors.',
  },
  {
    title: 'UFO TAXI. ONE WAY ONLY',
    text: 'First 3 experiments are free!',
    sprite: 'saucer',
    background: 'radial-gradient(circle, #6600cc, #000033)',
    color: '#ffff00',
    reply: 'Your saucer arrives in 5 minutes. Wear a tinfoil hat.',
  },
];
