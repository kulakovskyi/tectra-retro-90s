import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Clue {
  sprite: PixelSpriteName;
  title: string;
  text: string;
  x: number;
  y: number;
  tilt: number;
}
