import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Card {
  id: number;
  face: PixelSpriteName;
  found: boolean;
}
