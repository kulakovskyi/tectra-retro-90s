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
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { drawSprite } from '@ui-kit/pixel-sprite';
import { WindowFrameComponent } from '@ui-kit/window-frame';
import { HEIGHT, WIDTH } from '../../data/fishtank.data';
import { Fish } from '../../types/fishtank.interface';

@Component({
  selector: 'retro-fishtank',
  imports: [TxButton, WindowFrameComponent],
  templateUrl: './fishtank.component.html',
  styleUrl: './fishtank.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FishtankComponent {
  readonly closed = output<void>();
  protected readonly fishes = signal(4);
  protected readonly note = signal('Click the glass. Actually, do not.');
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private readonly fish: Fish[] = Array.from({ length: 4 }, () => this.spawn());
  private food: { x: number; y: number }[] = [];

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const context = this.canvas().nativeElement.getContext('2d');
      if (context) {
        startFrameLoop(destroyRef, 24, (frame) => this.draw(context, frame));
      }
    });
  }

  protected feed(): void {
    this.food.push(...Array.from({ length: 6 }, () => ({ x: 20 + Math.random() * 180, y: 4 })));
    this.player.notes([79, 76, 74], 0.06, 'sine');
    this.note.set('Pizza flakes. They love it.');
  }

  protected add(): void {
    if (this.fish.length >= 14) {
      this.note.set('The tank is full. Try a bigger monitor.');
      return;
    }
    this.fish.push(this.spawn());
    this.fishes.set(this.fish.length);
    this.note.set(`${this.fish.length} fish. None of them can swim backwards.`);
  }

  protected knock(event: MouseEvent): void {
    const box = this.canvas().nativeElement.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * WIDTH;
    this.fish.forEach((fish) => (fish.dx = (fish.x > x ? 1 : -1) * 4));
    this.player.hit('kick');
    this.note.set('RUDE! They will remember this for 3 seconds.');
  }

  private spawn(): Fish {
    return {
      x: Math.random() * WIDTH,
      y: 20 + Math.random() * 80,
      dx: Math.random() < 0.5 ? -1 : 1,
      dy: 0,
      size: Math.random() < 0.35 ? 2 : 1,
    };
  }

  private draw(context: CanvasRenderingContext2D, frame: number): void {
    const water = context.createLinearGradient(0, 0, 0, HEIGHT);
    water.addColorStop(0, '#00ccff');
    water.addColorStop(1, '#000088');
    context.fillStyle = water;
    context.fillRect(0, 0, WIDTH, HEIGHT);
    context.fillStyle = '#ffcc66';
    context.fillRect(0, HEIGHT - 12, WIDTH, 12);
    for (let weed = 0; weed < 7; weed++) {
      context.fillStyle = weed % 2 ? '#00aa44' : '#66dd00';
      for (let part = 0; part < 9; part++) {
        context.fillRect(14 + weed * 32 + Math.sin(frame / 10 + part / 2 + weed) * 3, HEIGHT - 14 - part * 5, 4, 6);
      }
    }
    drawSprite(context, 'house', 150, HEIGHT - 46, 3, 0);
    drawSprite(context, 'skull', 60, HEIGHT - 22, 1, Math.floor(frame / 12) % 2);
    context.fillStyle = 'rgba(255, 255, 255, 0.7)';
    for (let bubble = 0; bubble < 12; bubble++) {
      const y = HEIGHT - ((frame * (0.8 + (bubble % 3) * 0.3) + bubble * 31) % HEIGHT);
      context.fillRect(((bubble * 53) % WIDTH) + Math.sin(frame / 8 + bubble) * 3, y, 2, 2);
    }
    this.food = this.food.filter((flake) => (flake.y += 0.5) < HEIGHT - 12);
    context.fillStyle = '#ff3300';
    this.food.forEach((flake) => context.fillRect(flake.x, flake.y, 2, 2));
    this.fish.forEach((fish) => this.swim(context, fish, frame));
  }

  private swim(context: CanvasRenderingContext2D, fish: Fish, frame: number): void {
    const target = this.food[0];
    if (target) {
      fish.dx += Math.sign(target.x - fish.x) * 0.12;
      fish.dy += Math.sign(target.y - fish.y) * 0.08;
      this.food = this.food.filter((flake) => Math.hypot(flake.x - fish.x, flake.y - fish.y) > 9);
    } else {
      fish.dy += (Math.random() - 0.5) * 0.12;
    }
    fish.dx = Math.max(-4, Math.min(4, fish.dx * 0.985 + Math.sign(fish.dx) * 0.012));
    fish.dy = Math.max(-1, Math.min(1, fish.dy * 0.95));
    fish.x += fish.dx;
    fish.y = Math.max(8, Math.min(HEIGHT - 24, fish.y + fish.dy));
    if ((fish.x < 8 && fish.dx < 0) || (fish.x > WIDTH - 8 && fish.dx > 0)) {
      fish.dx *= -1;
    }
    context.save();
    context.translate(Math.round(fish.x), Math.round(fish.y));
    context.scale(fish.dx < 0 ? -1 : 1, 1);
    drawSprite(context, 'fish', -8 * fish.size, -4 * fish.size, fish.size, frame % 40 < 3 ? 1 : 0);
    context.restore();
  }
}
