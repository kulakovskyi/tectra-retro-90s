import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface StormWindow {
  id: number;
  left: number;
  top: number;
  title: string;
  text: string;
  color: string;
  sprite: PixelSpriteName;
}
