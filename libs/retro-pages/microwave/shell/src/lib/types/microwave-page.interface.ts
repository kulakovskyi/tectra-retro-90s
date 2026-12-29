import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Snack {
  name: string;
  sprite: PixelSpriteName;
  cold: string;
  good: string;
  boom: string;
  perfect: [number, number];
}
