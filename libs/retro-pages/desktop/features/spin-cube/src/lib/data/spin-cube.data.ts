import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export const FACES: { sprite: PixelSpriteName; turn: string; color: string }[] = [
  { sprite: 'cat', turn: 'translateZ(45px)', color: '#00ffff' },
  { sprite: 'skull', turn: 'rotateY(180deg) translateZ(45px)', color: '#ff0000' },
  { sprite: 'smile', turn: 'rotateY(90deg) translateZ(45px)', color: '#00cc00' },
  { sprite: 'joker', turn: 'rotateY(-90deg) translateZ(45px)', color: '#ffff00' },
  { sprite: 'disk', turn: 'rotateX(90deg) translateZ(45px)', color: '#ff99ff' },
  { sprite: 'flower', turn: 'rotateX(-90deg) translateZ(45px)', color: '#ff9900' },
];
