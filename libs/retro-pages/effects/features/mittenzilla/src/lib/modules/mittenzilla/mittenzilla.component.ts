import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, output } from '@angular/core';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { LENGTH } from '../../data/mittenzilla.data';

@Component({
  selector: 'retro-mittenzilla',
  imports: [PixelSpriteComponent],
  templateUrl: './mittenzilla.component.html',
  styleUrl: './mittenzilla.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class MittenzillaComponent {
  readonly finished = output<void>();
  protected readonly scale = Math.max(16, Math.round(innerHeight / 20));

  constructor() {
    const timer = setTimeout(() => this.finished.emit(), LENGTH);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
    afterNextRender(() => this.smash());
  }

  private smash(): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const width = this.scale * 16;
    const road = innerWidth * 1.05 + width * 1.1;
    document
      .querySelectorAll('.site header > *, .site aside > *, .site nav > *, .site main > * > *, .site .ticker')
      .forEach((part) => {
        const box = part.getBoundingClientRect();
        if (box.bottom < innerHeight * 0.3 || box.top > innerHeight) {
          return;
        }
        const reached = ((innerWidth * 1.05 - (box.left + box.width / 2)) / road) * LENGTH;
        const flight = `translate(${-250 - Math.random() * 500}px, ${-200 - Math.random() * 500}px) rotate(${-300 - Math.random() * 500}deg) scale(0.5)`;
        part.animate(
          [
            { transform: 'none', offset: 0, easing: 'ease-out' },
            { transform: flight, offset: 0.35 },
            { transform: flight, offset: 0.7, easing: 'ease-in-out' },
            { transform: 'none', offset: 1 },
          ],
          { duration: 5000, delay: Math.max(0, reached), fill: 'none' },
        );
      });
  }
}
