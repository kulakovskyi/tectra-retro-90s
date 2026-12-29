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
import { GOAL, HEIGHT, PADDLE, WIDTH } from '../../data/pong.data';

@Component({
  selector: 'retro-pong',
  imports: [TxButton],
  templateUrl: './pong.component.html',
  styleUrl: './pong.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'press($event, true)', '(document:keyup)': 'press($event, false)' },
})
export class PongComponent {
  protected readonly running = signal(false);
  protected readonly message = signal('First to 5. Mittens plays dirty: move with the mouse or ▲▼.');
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private readonly held = new Set<string>();
  private readonly ball = { x: WIDTH / 2, y: HEIGHT / 2, dx: 5, dy: 2 };
  private mine = HEIGHT / 2;
  private cat = HEIGHT / 2;
  private score = [0, 0];
  private distracted = 0;
  private frame = 0;
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    afterNextRender(() => this.draw());
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected start(): void {
    clearInterval(this.timer);
    this.score = [0, 0];
    this.serve(1);
    this.running.set(true);
    this.message.set('GO!');
    this.timer = setInterval(() => this.tick(), 25);
  }

  protected press(event: KeyboardEvent, down: boolean): void {
    if (!this.running() || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) {
      return;
    }
    event.preventDefault();
    if (down) {
      this.held.add(event.key);
    } else {
      this.held.delete(event.key);
    }
  }

  protected aim(event: PointerEvent): void {
    const box = this.canvas().nativeElement.getBoundingClientRect();
    this.mine = this.clamp(((event.clientY - box.top) / box.height) * HEIGHT);
  }

  protected shift(distance: number): void {
    this.mine = this.clamp(this.mine + distance);
  }

  private serve(side: number): void {
    Object.assign(this.ball, {
      x: WIDTH / 2,
      y: HEIGHT / 2,
      dx: 5 * side,
      dy: Math.random() * 6 - 3,
    });
  }

  private tick(): void {
    this.frame++;
    if (this.held.has('ArrowUp')) {
      this.shift(-7);
    }
    if (this.held.has('ArrowDown')) {
      this.shift(7);
    }
    if (this.distracted > 0) {
      this.distracted--;
    } else if (Math.random() < 0.004) {
      this.distracted = 45;
      this.message.set('Mittens saw a bird! NOW!!!');
    }
    if (!this.distracted) {
      const gap = this.ball.y - this.cat;
      this.cat = this.clamp(this.cat + Math.max(-3.7, Math.min(3.7, gap)));
    }
    const ball = this.ball;
    ball.x += ball.dx;
    ball.y += ball.dy;
    if (ball.y < 8 || ball.y > HEIGHT - 8) {
      ball.dy *= -1;
      ball.y = Math.max(8, Math.min(HEIGHT - 8, ball.y));
    }
    this.bounce(24, this.mine, ball.dx < 0);
    this.bounce(WIDTH - 24, this.cat, ball.dx > 0);
    if (ball.x < -10 || ball.x > WIDTH + 10) {
      this.point(ball.x < 0 ? 1 : 0);
    }
    this.draw();
  }

  private bounce(x: number, paddle: number, coming: boolean): void {
    const ball = this.ball;
    if (coming && Math.abs(ball.x - x) < 9 && Math.abs(ball.y - paddle) < PADDLE / 2 + 8) {
      ball.dx = Math.max(-11, Math.min(11, -ball.dx * 1.06));
      ball.dy += (ball.y - paddle) / 9;
      this.player.beep(x < 100 ? 480 : 620, 0.05);
    }
  }

  private point(winner: number): void {
    this.score[winner]++;
    this.player.notes(winner === 0 ? [72, 79] : [55, 48], 0.1);
    this.message.set(winner === 0 ? 'POINT! Mittens blames the ball.' : 'Mittens scores and licks a paw.');
    if (this.score[winner] < GOAL) {
      this.serve(winner === 0 ? 1 : -1);
      return;
    }
    clearInterval(this.timer);
    this.running.set(false);
    this.held.clear();
    if (winner === 0) {
      this.message.set('YOU BEAT A CAT!!! Are you proud?');
      this.stickers.award('pong');
    } else {
      this.message.set('You lost to a cat. Tell no one.');
    }
  }

  private clamp(value: number): number {
    return Math.max(PADDLE / 2, Math.min(HEIGHT - PADDLE / 2, value));
  }

  private draw(): void {
    const context = this.canvas().nativeElement.getContext('2d');
    if (!context) {
      return;
    }
    context.fillStyle = '#004400';
    context.fillRect(0, 0, WIDTH, HEIGHT);
    context.fillStyle = '#ffffff';
    for (let y = 6; y < HEIGHT; y += 24) {
      context.fillRect(WIDTH / 2 - 3, y, 6, 12);
    }
    context.font = 'bold 60px Impact, sans-serif';
    context.textAlign = 'center';
    context.fillStyle = '#66ff66';
    context.fillText(String(this.score[0]), 150, 66);
    context.fillText(String(this.score[1]), 330, 66);
    context.fillStyle = '#ff00ff';
    context.fillRect(14, this.mine - PADDLE / 2, 10, PADDLE);
    context.fillStyle = '#ff9900';
    context.fillRect(WIDTH - 24, this.cat - PADDLE / 2, 10, PADDLE);
    drawSprite(context, 'cat', WIDTH - 82, this.cat - 20, 3, this.distracted ? 1 : Math.floor(this.frame / 12) % 2);
    context.fillStyle = '#ffff00';
    context.fillRect(this.ball.x - 7, this.ball.y - 7, 14, 14);
  }
}
