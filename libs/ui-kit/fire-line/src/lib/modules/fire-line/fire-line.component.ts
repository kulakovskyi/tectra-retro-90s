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
import { HEAT, HEIGHT, WIDTH } from '../../data/fire-line.data';
import { heatColor } from '../../functions/heat-color.function';

@Component({
  selector: 'retro-fire',
  templateUrl: './fire-line.component.html',
  styleUrl: './fire-line.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class FireLineComponent {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);
  private readonly cells = new Uint8Array(WIDTH * HEIGHT).fill(HEAT, WIDTH * (HEIGHT - 1));

  constructor() {
    afterNextRender(() => {
      const context = this.canvas().nativeElement.getContext('2d');
      if (!context) {
        return;
      }
      const image = context.createImageData(WIDTH, HEIGHT);
      for (let warmUp = 0; warmUp < 40; warmUp++) {
        this.spread();
      }
      startFrameLoop(this.destroyRef, 18, () => {
        this.spread();
        this.cells.forEach((heat, index) => image.data.set(heatColor(heat), index * 4));
        context.putImageData(image, 0, 0);
      });
    });
  }

  private spread(): void {
    for (let y = 1; y < HEIGHT; y++) {
      for (let x = 0; x < WIDTH; x++) {
        const source = y * WIDTH + x;
        const drift = Math.floor(Math.random() * 3) - 1;
        const column = (x + drift + WIDTH) % WIDTH;
        this.cells[(y - 1) * WIDTH + column] = Math.max(0, this.cells[source] - Math.floor(Math.random() * 3.4));
      }
    }
  }
}
