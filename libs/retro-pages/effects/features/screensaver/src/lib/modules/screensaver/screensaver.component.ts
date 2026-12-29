import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  output,
  viewChild,
} from '@angular/core';
import { startFrameLoop } from '@core-utils/frame-loop';
import { drawSprite } from '@ui-kit/pixel-sprite';
import { COLORS, HEIGHT, WIDTH } from '../../data/screensaver.data';

@Component({
  selector: 'retro-screensaver',
  templateUrl: './screensaver.component.html',
  styleUrl: './screensaver.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'img',
    'aria-label': 'Screensaver. Press any key to return',
    '(document:pointerdown)': 'wake()',
    '(document:keydown)': 'wake()',
    '(document:pointermove)': 'nudge($event)',
  },
})
export class ScreensaverComponent {
  readonly woken = output<void>();
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);
  private readonly born = performance.now();
  private readonly stars = Array.from({ length: 220 }, () => ({
    x: Math.random() * 2 - 1,
    y: Math.random() * 2 - 1,
    z: Math.random(),
  }));
  private readonly pipes = Math.random() < 0.5;
  private readonly heads = COLORS.slice(0, 4).map((color, index) => ({
    x: 60 + index * 120,
    y: 60 + index * 50,
    dx: index % 2 ? 0 : 6,
    dy: index % 2 ? 6 : 0,
    color,
  }));
  private readonly logo = { x: 60, y: 90, dx: 2, dy: 1.4, color: 0 };

  constructor() {
    afterNextRender(() => {
      const context = this.canvas().nativeElement.getContext('2d');
      if (context) {
        startFrameLoop(this.destroyRef, 30, (frame) =>
          this.pipes ? this.plumb(context, frame) : this.draw(context, frame),
        );
      }
    });
  }

  protected wake(): void {
    if (performance.now() - this.born > 600) {
      this.woken.emit();
    }
  }

  protected nudge(event: PointerEvent): void {
    if (Math.abs(event.movementX) + Math.abs(event.movementY) > 6) {
      this.wake();
    }
  }

  private plumb(context: CanvasRenderingContext2D, frame: number): void {
    if (frame % 700 === 0) {
      context.fillStyle = '#000000';
      context.fillRect(0, 0, WIDTH, HEIGHT);
    }
    for (const head of this.heads) {
      if (Math.random() < 0.07) {
        const turn = Math.random() < 0.5 ? 1 : -1;
        this.ball(context, head.x, head.y, 11, head.color);
        [head.dx, head.dy] = [head.dy * turn, head.dx * turn];
      }
      for (let part = 0; part < 6; part++) {
        head.x = (head.x + head.dx / 6 + WIDTH) % WIDTH;
        head.y = (head.y + head.dy / 6 + HEIGHT) % HEIGHT;
        this.ball(context, head.x, head.y, 7, head.color);
      }
    }
  }

  private ball(context: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string): void {
    const shine = context.createRadialGradient(x - radius / 3, y - radius / 3, 1, x, y, radius);
    shine.addColorStop(0, '#ffffff');
    shine.addColorStop(0.35, color);
    shine.addColorStop(1, '#000000');
    context.fillStyle = shine;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }

  private draw(context: CanvasRenderingContext2D, frame: number): void {
    context.fillStyle = '#000000';
    context.fillRect(0, 0, WIDTH, HEIGHT);
    for (const star of this.stars) {
      star.z = star.z <= 0.02 ? 1 : star.z - 0.008;
      const left = WIDTH / 2 + (star.x / star.z) * 120;
      const top = HEIGHT / 2 + (star.y / star.z) * 90;
      const size = star.z < 0.3 ? 3 : star.z < 0.6 ? 2 : 1;
      context.fillStyle = star.z < 0.5 ? '#ffffff' : '#8888ff';
      context.fillRect(left, top, size, size);
    }
    for (let index = 0; index < 5; index++) {
      const left = ((frame * (1.5 + index * 0.4) + index * 130) % (WIDTH + 80)) - 60;
      const top = HEIGHT - ((frame * (0.8 + index * 0.2) + index * 90) % (HEIGHT + 60));
      drawSprite(context, 'iron', left, top, 2, Math.floor(frame / 8 + index) % 2);
    }
    const logo = this.logo;
    logo.x += logo.dx;
    logo.y += logo.dy;
    if (logo.x < 0 || logo.x > WIDTH - 150) {
      logo.dx *= -1;
      logo.color++;
    }
    if (logo.y < 40 || logo.y > HEIGHT - 6) {
      logo.dy *= -1;
      logo.color++;
    }
    context.font = '46px Impact, sans-serif';
    context.fillStyle = '#444444';
    context.fillText('KEVIN 97', logo.x + 3, logo.y + 3, 150);
    context.fillStyle = COLORS[logo.color % COLORS.length];
    context.fillText('KEVIN 97', logo.x, logo.y, 150);
  }
}
