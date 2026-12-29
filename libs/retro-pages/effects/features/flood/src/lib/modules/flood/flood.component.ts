import { ChangeDetectionStrategy, Component, DestroyRef, inject, output } from '@angular/core';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { THINGS } from '../../data/flood.data';

@Component({
  selector: 'retro-flood',
  imports: [PixelSpriteComponent],
  templateUrl: './flood.component.html',
  styleUrl: './flood.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class FloodComponent {
  readonly finished = output<void>();
  protected readonly things = THINGS;
  protected readonly bubbles = Array.from({ length: 18 }, (_, index) => index);

  constructor() {
    const timer = setTimeout(() => this.finished.emit(), 10000);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }
}
