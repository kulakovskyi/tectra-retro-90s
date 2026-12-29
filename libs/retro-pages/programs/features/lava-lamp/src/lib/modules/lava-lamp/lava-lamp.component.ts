import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { startFrameLoop } from '@core-utils/frame-loop';
import { WindowFrameComponent } from '@ui-kit/window-frame';
import { COLORS, HEIGHT, WIDTH } from '../../data/lava-lamp.data';

@Component({
  selector: 'retro-lava-lamp',
  imports: [TxButton, WindowFrameComponent],
  templateUrl: './lava-lamp.component.html',
  styleUrl: './lava-lamp.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LavaLampComponent {
  readonly closed = output<void>();
  protected readonly color = signal(0);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const context = this.canvas().nativeElement.getContext('2d');
      if (!context) {
        return;
      }
      const image = context.createImageData(WIDTH, HEIGHT);
      startFrameLoop(destroyRef, 20, (frame) => {
        const [wax, water] = COLORS[this.color() % COLORS.length];
        const blobs = Array.from({ length: 6 }, (_, index) => ({
          x: WIDTH / 2 + Math.sin(frame / (34 + index * 7) + index * 2) * 13,
          y: HEIGHT / 2 + Math.cos(frame / (46 + index * 11) + index * 1.7) * 46,
          power: 13 + index * 5,
        }));
        for (let y = 0; y < HEIGHT; y++) {
          for (let x = 0; x < WIDTH; x++) {
            let heat = 7 / (HEIGHT - y + 3) + 3 / (y + 4);
            for (const blob of blobs) {
              heat += blob.power / ((x - blob.x) ** 2 + (y - blob.y) ** 2 + 1);
            }
            const mix = heat > 1.05 ? 1 : heat > 0.85 ? 0.6 : 0;
            const at = (y * WIDTH + x) * 4;
            for (let channel = 0; channel < 3; channel++) {
              image.data[at + channel] = wax[channel] * mix + water[channel] * (1 - mix);
            }
            image.data[at + 3] = 255;
          }
        }
        context.putImageData(image, 0, 0);
      });
    });
  }
}
