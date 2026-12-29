import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Profile {
  name: string;
  age: string;
  sprite: PixelSpriteName;
  bio: string;
  likes: string[];
  line: string | null;
}
