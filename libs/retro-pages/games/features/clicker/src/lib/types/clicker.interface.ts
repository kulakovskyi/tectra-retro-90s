import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Helper {
  id: string;
  name: string;
  about: string;
  price: number;
  speed: number;
  sprite: PixelSpriteName;
}
