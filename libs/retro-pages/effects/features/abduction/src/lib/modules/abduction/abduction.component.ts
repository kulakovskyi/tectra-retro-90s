import { ChangeDetectionStrategy, Component, DestroyRef, inject, output, signal } from '@angular/core';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';

@Component({
  selector: 'retro-abduction',
  imports: [PixelSpriteComponent],
  templateUrl: './abduction.component.html',
  styleUrl: './abduction.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class AbductionComponent {
  readonly finished = output<void>();
  protected readonly spot = signal({ x: innerWidth / 2, y: innerHeight / 2, height: 80 });

  constructor() {
    const targets = [...document.querySelectorAll('.site aside > *, .site main > * > *, .site header > *')].filter(
      (part) => {
        const box = part.getBoundingClientRect();
        return box.top > 60 && box.bottom < innerHeight - 40 && box.height > 30;
      },
    );
    const target = targets[Math.floor(Math.random() * targets.length)];
    if (target) {
      const box = target.getBoundingClientRect();
      this.spot.set({ x: box.left + box.width / 2, y: box.top, height: box.height });
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const lift = `translateY(-${Math.round(box.height / 2 + 110)}px) scale(0) rotate(300deg)`;
        target.animate(
          [
            { transform: 'none', offset: 0 },
            { transform: 'none', offset: 0.24 },
            { transform: lift, offset: 0.62 },
            { transform: lift, offset: 0.88 },
            { transform: 'translateY(-100vh)', offset: 0.89, easing: 'ease-in' },
            { transform: 'none', offset: 1 },
          ],
          { duration: 8200 },
        );
      }
    }
    const timer = setTimeout(() => this.finished.emit(), 7200);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }
}
