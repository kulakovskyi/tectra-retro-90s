import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { startFrameLoop } from '@core-utils/frame-loop';
import { SYMBOLS } from '../../data/digital-rain.data';

@Component({
  selector: 'retro-digital-rain',
  templateUrl: './digital-rain.component.html',
  styleUrl: './digital-rain.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class DigitalRainComponent {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);
  private readonly drops = Array.from({ length: 33 }, () => Math.random() * 25);

  constructor() {
    afterNextRender(() => {
      const context = this.canvas().nativeElement.getContext('2d');
      if (!context) {
        return;
      }
      startFrameLoop(this.destroyRef, 14, () => {
        context.fillStyle = 'rgba(0, 0, 0, 0.16)';
        context.fillRect(0, 0, 520, 400);
        context.fillStyle = '#00ff00';
        context.font = 'bold 16px monospace';
        this.drops.forEach((drop, column) => {
          context.fillText(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], column * 16, drop * 16);
          this.drops[column] = drop > 25 && Math.random() > 0.9 ? 0 : drop + 1;
        });
      });
    });
  }
}
