import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Drop {
  id: number;
  left: number;
  delay: number;
  scale: number;
  sprite: PixelSpriteName;
}
