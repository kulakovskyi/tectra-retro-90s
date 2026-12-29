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
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { CELL, COLUMNS, KEYS, KEYS_LIST, ROWS } from '../../data/snake.data';
import { Point } from '../../types/snake.interface';

@Component({
  selector: 'retro-snake',
  imports: [TxButton],
  templateUrl: './snake.component.html',
  styleUrl: './snake.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'onKey($event)' },
})
export class SnakeComponent {
  protected readonly keys = KEYS_LIST;
  protected readonly score = signal(0);
  protected readonly best = storedSignal('snake-best', 0);
  protected readonly running = signal(false);
  protected readonly message = signal('Use the arrow keys. Eat floppies, do not eat yourself!');
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private snake: Point[] = [
    { x: 8, y: 8 },
    { x: 7, y: 8 },
    { x: 6, y: 8 },
  ];
  private direction: Point = { x: 1, y: 0 };
  private queue: Point[] = [];
  private food: Point = { x: 16, y: 8 };
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    afterNextRender(() => this.draw());
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected start(): void {
    clearTimeout(this.timer);
    this.snake = [
      { x: 8, y: 8 },
      { x: 7, y: 8 },
      { x: 6, y: 8 },
    ];
    this.direction = { x: 1, y: 0 };
    this.queue = [];
    this.score.set(0);
    this.running.set(true);
    this.message.set('SLITHER!!!');
    this.drop();
    this.schedule();
  }

  protected onKey(event: KeyboardEvent): void {
    if (this.running() && KEYS[event.key]) {
      event.preventDefault();
      this.turn(event.key);
    }
  }

  protected turn(key: string): void {
    const next = KEYS[key];
    const last = this.queue.at(-1) ?? this.direction;
    if (this.queue.length < 3 && next.x !== -last.x && next.y !== -last.y) {
      this.queue.push(next);
    }
  }

  private schedule(): void {
    this.timer = setTimeout(() => this.move(), Math.max(60, 150 - this.score() * 4));
  }

  private move(): void {
    this.direction = this.queue.shift() ?? this.direction;
    const head = { x: this.snake[0].x + this.direction.x, y: this.snake[0].y + this.direction.y };
    const eats = this.same(head, this.food);
    const body = eats ? this.snake : this.snake.slice(0, -1);
    const outside = head.x < 0 || head.y < 0 || head.x >= COLUMNS || head.y >= ROWS;
    if (outside || body.some((part) => this.same(part, head))) {
      this.running.set(false);
      this.message.set(outside ? 'Hit the fence! The snake is in the ER.' : 'You ate yourself! Bon appetit.');
      this.player.crash();
      return;
    }
    this.snake = [head, ...body];
    if (eats) {
      this.score.update((score) => score + 1);
      if (this.score() >= 8) {
        this.stickers.award('snake');
      }
      this.best.update((best) => Math.max(best, this.score()));
      this.player.notes([72, 79], 0.06);
      this.drop();
    }
    this.draw();
    this.schedule();
  }

  private drop(): void {
    do {
      this.food = { x: Math.floor(Math.random() * COLUMNS), y: Math.floor(Math.random() * ROWS) };
    } while (this.snake.some((part) => this.same(part, this.food)));
    this.draw();
  }

  private draw(): void {
    const context = this.canvas().nativeElement.getContext('2d');
    if (!context) {
      return;
    }
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLUMNS; x++) {
        context.fillStyle = (x + y) % 2 ? '#000044' : '#000066';
        context.fillRect(x * CELL, y * CELL, CELL, CELL);
      }
    }
    context.fillStyle = '#ff0000';
    context.fillRect(this.food.x * CELL + 2, this.food.y * CELL + 2, 16, 16);
    context.fillStyle = '#ffffff';
    context.fillRect(this.food.x * CELL + 5, this.food.y * CELL + 9, 10, 9);
    context.fillRect(this.food.x * CELL + 7, this.food.y * CELL + 2, 6, 4);
    this.snake.forEach((part, index) => {
      context.fillStyle = `hsl(${index * 24}, 100%, 55%)`;
      context.fillRect(part.x * CELL + 1, part.y * CELL + 1, CELL - 2, CELL - 2);
    });
    const head = this.snake[0];
    context.fillStyle = '#000000';
    context.fillRect(head.x * CELL + 4, head.y * CELL + 5, 4, 5);
    context.fillRect(head.x * CELL + 12, head.y * CELL + 5, 4, 5);
  }

  private same(first: Point, second: Point): boolean {
    return first.x === second.x && first.y === second.y;
  }
}
