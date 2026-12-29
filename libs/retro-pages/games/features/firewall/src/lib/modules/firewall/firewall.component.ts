import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { drawSprite } from '@ui-kit/pixel-sprite';
import { BRICK, COLUMNS, DEPTH, HEIGHT, ROWS, TOP, WIDTH } from '../../data/firewall.data';

@Component({
  selector: 'retro-firewall',
  imports: [TxButton],
  templateUrl: './firewall.component.html',
  styleUrl: './firewall.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'press($event, true)', '(document:keyup)': 'press($event, false)' },
})
export class FirewallComponent {
  protected readonly running = signal(false);
  protected readonly left = signal(COLUMNS * ROWS);
  protected readonly lives = signal(3);
  protected readonly message = signal('It is a wall. It is on fire. Mouse or arrows move, click or space launches.');
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private readonly held = new Set<string>();
  private bricks: boolean[] = Array.from({ length: COLUMNS * ROWS }, () => true);
  private paddle = WIDTH / 2;
  private ball = { x: WIDTH / 2, y: HEIGHT - 40, dx: 0, dy: 0 };
  private stuck = true;
  private frame = 0;
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    afterNextRender(() => this.draw());
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected start(): void {
    clearInterval(this.timer);
    this.bricks = this.bricks.map(() => true);
    this.left.set(this.bricks.length);
    this.lives.set(3);
    this.stuck = true;
    this.running.set(true);
    this.message.set('Launch the ball!');
    this.timer = setInterval(() => this.tick(), 20);
  }

  protected launch(): void {
    if (this.running() && this.stuck) {
      this.stuck = false;
      this.ball.dx = Math.random() * 4 - 2;
      this.ball.dy = -5;
      this.player.beep(700, 0.08);
    }
  }

  protected aim(event: PointerEvent): void {
    const box = this.canvas().nativeElement.getBoundingClientRect();
    this.place(((event.clientX - box.left) / box.width) * WIDTH);
  }

  protected shift(distance: number): void {
    this.place(this.paddle + distance);
  }

  protected press(event: KeyboardEvent, down: boolean): void {
    if (!this.running() || !['ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
      return;
    }
    event.preventDefault();
    if (down) {
      this.held.add(event.key);
    } else {
      this.held.delete(event.key);
    }
    if (down && event.key === ' ') {
      this.launch();
    }
  }

  private place(x: number): void {
    this.paddle = Math.max(42, Math.min(WIDTH - 42, x));
  }

  private tick(): void {
    this.frame++;
    if (this.held.has('ArrowLeft')) {
      this.shift(-8);
    }
    if (this.held.has('ArrowRight')) {
      this.shift(8);
    }
    const ball = this.ball;
    if (this.stuck) {
      ball.x = this.paddle;
      ball.y = HEIGHT - 34;
      this.draw();
      return;
    }
    ball.x += ball.dx;
    if (ball.x < 7 || ball.x > WIDTH - 7) {
      ball.dx *= -1;
      ball.x = Math.max(7, Math.min(WIDTH - 7, ball.x));
    }
    if (this.smash()) {
      ball.dx *= -1;
    }
    ball.y += ball.dy;
    if (ball.y < 7) {
      ball.dy = Math.abs(ball.dy);
    }
    if (this.smash()) {
      ball.dy *= -1;
    }
    if (ball.dy > 0 && ball.y > HEIGHT - 32 && ball.y < HEIGHT - 14 && Math.abs(ball.x - this.paddle) < 46) {
      ball.dy = -Math.min(7.5, Math.abs(ball.dy) * 1.02);
      ball.dx = (ball.x - this.paddle) / 8;
      this.player.beep(420, 0.05);
    }
    if (ball.y > HEIGHT + 12) {
      this.miss();
    }
    this.draw();
  }

  private smash(): boolean {
    const column = Math.floor(this.ball.x / BRICK);
    const row = Math.floor((this.ball.y - TOP) / DEPTH);
    const index = row * COLUMNS + column;
    if (row < 0 || row >= ROWS || !this.bricks[index]) {
      return false;
    }
    this.bricks[index] = false;
    this.left.update((left) => left - 1);
    this.player.beep(900 - row * 90, 0.05);
    if (this.left() === 0) {
      clearInterval(this.timer);
      this.running.set(false);
      this.message.set('ACCESS GRANTED! Behind the firewall was another cat picture.');
      this.player.notes([60, 64, 67, 72, 76, 79], 0.1);
      this.stickers.award('firewall');
    }
    return true;
  }

  private miss(): void {
    this.lives.update((lives) => lives - 1);
    this.stuck = true;
    this.player.crash();
    if (this.lives() > 0) {
      this.message.set('The ball fell off the internet. Launch another one!');
      return;
    }
    clearInterval(this.timer);
    this.running.set(false);
    this.message.set('ACCESS DENIED. Dave’s firewall wins. Dave does not know he has one.');
  }

  private draw(): void {
    const context = this.canvas().nativeElement.getContext('2d');
    if (!context) {
      return;
    }
    context.fillStyle = '#110000';
    context.fillRect(0, 0, WIDTH, HEIGHT);
    if (!this.left()) {
      drawSprite(context, 'cat', 160, 60, 10, Math.floor(this.frame / 12) % 2);
    }
    this.bricks.forEach((alive, index) => {
      if (!alive) {
        return;
      }
      const column = index % COLUMNS;
      const row = Math.floor(index / COLUMNS);
      const flicker = Math.sin(this.frame / 6 + index * 1.7) * 12;
      context.fillStyle = `hsl(${4 + row * 9 + flicker / 2}, 100%, ${46 + flicker / 2}%)`;
      context.fillRect(column * BRICK + 1, TOP + row * DEPTH + 1, BRICK - 2, DEPTH - 2);
      if (row === 0) {
        context.fillStyle = '#ffee00';
        for (let flame = 0; flame < 5; flame++) {
          const height = 6 + Math.abs(Math.sin(this.frame / 5 + index + flame * 2)) * 18;
          context.fillRect(column * BRICK + 3 + flame * 9, TOP - height, 6, height);
        }
      }
    });
    context.fillStyle = '#00ffff';
    context.fillRect(this.paddle - 42, HEIGHT - 24, 84, 12);
    context.fillStyle = '#ffffff';
    context.fillRect(this.paddle - 42, HEIGHT - 24, 84, 4);
    context.fillStyle = '#ffff00';
    context.fillRect(this.ball.x - 6, this.ball.y - 6, 12, 12);
  }
}
