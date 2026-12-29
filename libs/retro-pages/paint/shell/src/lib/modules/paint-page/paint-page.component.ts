import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxSelectButton } from '@tectra-ng/ui/select-button';
import { TxSlider } from '@tectra-ng/ui/slider';
import { TxToastService } from '@tectra-ng/ui/toast';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { drawSprite, PixelSpriteComponent, PixelSpriteName } from '@ui-kit/pixel-sprite';
import { COLORS, HEIGHT, STAMPS, TOOLS, WIDTH } from '../../data/paint-page.data';

@Component({
  selector: 'retro-paint-page',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxSelectButton, TxSlider],
  templateUrl: './paint-page.component.html',
  styleUrl: './paint-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaintPageComponent {
  protected readonly colors = COLORS;
  protected readonly tools = TOOLS;
  protected readonly stamps = STAMPS;
  protected readonly tool = signal<unknown>('rainbow');
  protected readonly stamp = signal<PixelSpriteName>('cat');
  protected readonly color = signal('#ff00ff');
  protected readonly size = signal(5);
  protected readonly canUndo = signal(false);
  protected readonly gallery = storedSignal<{ id: number; title: string; data: string }[]>('gallery', []);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private readonly toast = inject(TxToastService);
  private readonly history: ImageData[] = [];
  private last: { x: number; y: number } | null = null;
  private hue = 0;

  constructor() {
    afterNextRender(() => this.clear());
  }

  protected begin(event: PointerEvent): void {
    if (event.button !== 0) {
      return;
    }
    this.remember();
    const point = this.point(event);
    if (this.tool() === 'fill') {
      this.flood(Math.floor(point.x), Math.floor(point.y));
      return;
    }
    if (this.tool() === 'stamp') {
      drawSprite(this.context(), this.stamp(), Math.round(point.x - 12), Math.round(point.y - 12), 2);
      this.player.hit('meow');
      return;
    }
    this.canvas().nativeElement.setPointerCapture(event.pointerId);
    this.last = point;
    this.line(point, point);
  }

  protected move(event: PointerEvent): void {
    if (this.last) {
      const point = this.point(event);
      this.line(this.last, point);
      this.last = point;
    }
  }

  protected end(): void {
    this.last = null;
  }

  protected undo(): void {
    const image = this.history.pop();
    if (image) {
      this.context().putImageData(image, 0, 0);
    }
    this.canUndo.set(this.history.length > 0);
  }

  protected wipe(): void {
    this.remember();
    this.clear();
    this.player.hit('snare');
  }

  protected hang(): void {
    this.stickers.award('artist');
    const id = Date.now();
    const data = this.canvas().nativeElement.toDataURL('image/png');
    this.gallery.update((gallery) =>
      [{ id, title: `Masterpiece #${id % 1000}, mouse on canvas`, data }, ...gallery].slice(0, 6),
    );
    this.player.notes([60, 64, 67, 72]);
    this.toast.success('It is on the wall! We nailed it right into the rug.');
  }

  protected burn(id: number): void {
    this.gallery.update((gallery) => gallery.filter((picture) => picture.id !== id));
    this.player.crash();
  }

  private context(): CanvasRenderingContext2D {
    return this.canvas().nativeElement.getContext('2d', {
      willReadFrequently: true,
    }) as CanvasRenderingContext2D;
  }

  private clear(): void {
    const context = this.context();
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, WIDTH, HEIGHT);
  }

  private remember(): void {
    this.history.push(this.context().getImageData(0, 0, WIDTH, HEIGHT));
    if (this.history.length > 20) {
      this.history.shift();
    }
    this.canUndo.set(true);
  }

  private point(event: PointerEvent): { x: number; y: number } {
    const canvas = this.canvas().nativeElement;
    const box = canvas.getBoundingClientRect();
    const scale = box.width / canvas.offsetWidth;
    return {
      x: ((event.clientX - box.left - canvas.clientLeft * scale) / (canvas.clientWidth * scale)) * WIDTH,
      y: ((event.clientY - box.top - canvas.clientTop * scale) / (canvas.clientHeight * scale)) * HEIGHT,
    };
  }

  private line(from: { x: number; y: number }, to: { x: number; y: number }): void {
    const context = this.context();
    const size = this.size();
    const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y)));
    for (let step = 0; step <= steps; step++) {
      const x = from.x + ((to.x - from.x) * step) / steps;
      const y = from.y + ((to.y - from.y) * step) / steps;
      context.fillStyle = this.tool() === 'rainbow' ? `hsl(${(this.hue += 2)}, 100%, 50%)` : this.color();
      if (this.tool() === 'spray') {
        for (let dot = 0; dot < 5; dot++) {
          const angle = Math.random() * Math.PI * 2;
          const distance = Math.random() * size * 2;
          context.fillRect(
            Math.round(x + Math.cos(angle) * distance),
            Math.round(y + Math.sin(angle) * distance),
            1,
            1,
          );
        }
      } else {
        context.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), size, size);
      }
    }
  }

  private flood(x: number, y: number): void {
    const context = this.context();
    const image = context.getImageData(0, 0, WIDTH, HEIGHT);
    const pixels = new Uint32Array(image.data.buffer);
    const probe = context.createImageData(1, 1);
    const value = parseInt(this.color().slice(1), 16);
    probe.data.set([value >> 16, (value >> 8) & 255, value & 255, 255]);
    const paint = new Uint32Array(probe.data.buffer)[0];
    const target = pixels[y * WIDTH + x];
    if (target === paint || target === undefined) {
      return;
    }
    const queue = [y * WIDTH + x];
    while (queue.length) {
      const at = queue.pop() as number;
      if (pixels[at] !== target) {
        continue;
      }
      pixels[at] = paint;
      const column = at % WIDTH;
      if (column > 0) {
        queue.push(at - 1);
      }
      if (column < WIDTH - 1) {
        queue.push(at + 1);
      }
      queue.push(at - WIDTH, at + WIDTH);
    }
    context.putImageData(image, 0, 0);
  }
}
