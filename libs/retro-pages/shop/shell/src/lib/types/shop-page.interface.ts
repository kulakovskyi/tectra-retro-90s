import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Good {
  id: string;
  name: string;
  about: string;
  price: number;
  sprite: PixelSpriteName;
  tag: string;
}
