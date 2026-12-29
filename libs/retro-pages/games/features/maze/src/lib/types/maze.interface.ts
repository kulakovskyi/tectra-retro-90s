import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Actor {
  x: number;
  y: number;
  sprite: PixelSpriteName;
  size: number;
  dx: number;
  dy: number;
}

export type Color = [number, number, number];
