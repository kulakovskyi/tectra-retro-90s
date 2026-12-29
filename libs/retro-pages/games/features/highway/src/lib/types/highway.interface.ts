import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Lane {
  row: number;
  speed: number;
  sprite: PixelSpriteName;
  width: number;
  cars: number[];
}
