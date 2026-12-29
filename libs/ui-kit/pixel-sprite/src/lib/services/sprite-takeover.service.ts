import { Injectable, signal } from '@angular/core';
import { PixelSpriteName } from '../types/pixel-sprite.interface';

@Injectable({ providedIn: 'root' })
export class SpriteTakeoverService {
  readonly name = signal<PixelSpriteName | null>(null);
}
