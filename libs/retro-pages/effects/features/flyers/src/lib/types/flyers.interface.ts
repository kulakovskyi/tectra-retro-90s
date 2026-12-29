import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Flyer {
  sprite: PixelSpriteName;
  top: number;
  seconds: number;
  delay: number;
  scale: number;
  back: boolean;
}
