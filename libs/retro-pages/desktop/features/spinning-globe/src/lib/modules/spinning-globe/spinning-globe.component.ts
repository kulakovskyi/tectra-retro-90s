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
import { LAND, SIZE } from '../../data/spinning-globe.data';

@Component({
  selector: 'retro-globe',
  templateUrl: './spinning-globe.component.html',
  styleUrl: './spinning-globe.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class SpinningGlobeComponent {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const context = this.canvas().nativeElement.getContext('2d');
      if (context) {
        startFrameLoop(this.destroyRef, 12, (frame) => this.draw(context, frame));
      }
    });
  }

  private draw(context: CanvasRenderingContext2D, frame: number): void {
    const image = context.createImageData(SIZE, SIZE);
    const radius = SIZE / 2;
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const dx = (x + 0.5 - radius) / radius;
        const dy = (y + 0.5 - radius) / radius;
        const depth = 1 - dx * dx - dy * dy;
        if (depth < 0) {
          continue;
        }
        const longitude = Math.atan2(dx, Math.sqrt(depth)) / (Math.PI * 2);
        const latitude = Math.asin(dy) / Math.PI + 0.5;
        const column = Math.floor((((longitude - frame / 60) % 1) + 1) * 32) % 32;
        const row = Math.min(15, Math.floor(latitude * 16));
        const light = Math.max(0.25, Math.min(1, Math.sqrt(depth) * 0.9 - dx * 0.35 - dy * 0.35 + 0.15));
        const color = LAND[row][column] === '#' ? [0, 230, 0] : [0, 70, 255];
        image.data.set([color[0] * light, color[1] * light, color[2] * light, 255], (y * SIZE + x) * 4);
      }
    }
    context.putImageData(image, 0, 0);
  }
}
