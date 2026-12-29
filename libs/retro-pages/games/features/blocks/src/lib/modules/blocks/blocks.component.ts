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
import { CELL, COLUMNS, PIECES, PRAISE, ROWS } from '../../data/blocks.data';
import { Piece } from '../../types/blocks.interface';

@Component({
  selector: 'retro-blocks',
  imports: [TxButton],
  templateUrl: './blocks.component.html',
  styleUrl: './blocks.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'press($event)' },
})
export class BlocksComponent {
  protected readonly score = signal(0);
  protected readonly lines = signal(0);
  protected readonly best = storedSignal('blocks-best', 0);
  protected readonly running = signal(false);
  protected readonly message = signal('Homework is falling from the sky. Arrows move, ▲ rotates, space drops.');
  protected readonly next = signal(PIECES[2]);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private board: string[][] = this.empty();
  private piece: Piece = PIECES[0];
  private x = 3;
  private y = 0;
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    afterNextRender(() => this.draw());
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected start(): void {
    clearTimeout(this.timer);
    this.board = this.empty();
    this.score.set(0);
    this.lines.set(0);
    this.running.set(true);
    this.message.set('It is due TOMORROW!');
    this.spawn();
    this.schedule();
  }

  protected press(event: KeyboardEvent): void {
    if (!this.running()) {
      return;
    }
    const actions: Record<string, () => void> = {
      ArrowLeft: () => this.slide(-1),
      ArrowRight: () => this.slide(1),
      ArrowDown: () => this.fall(),
      ArrowUp: () => this.rotate(),
      ' ': () => this.drop(),
    };
    if (actions[event.key]) {
      event.preventDefault();
      actions[event.key]();
    }
  }

  protected slide(step: number): void {
    if (this.running() && this.fits(this.piece.cells, this.x + step, this.y)) {
      this.x += step;
      this.draw();
    }
  }

  protected rotate(): void {
    if (!this.running()) {
      return;
    }
    const cells = this.piece.cells[0].map((_, column) => this.piece.cells.map((row) => row[column]).reverse());
    const shift = [0, -1, 1, -2].find((offset) => this.fits(cells, this.x + offset, this.y));
    if (shift !== undefined) {
      this.x += shift;
      this.piece = { ...this.piece, cells };
      this.player.beep(760, 0.04);
      this.draw();
    }
  }

  protected drop(): void {
    if (!this.running()) {
      return;
    }
    while (this.fits(this.piece.cells, this.x, this.y + 1)) {
      this.y++;
    }
    this.land();
    this.draw();
  }

  private fall(): void {
    if (this.fits(this.piece.cells, this.x, this.y + 1)) {
      this.y++;
    } else {
      this.land();
    }
    this.draw();
  }

  private schedule(): void {
    this.timer = setTimeout(
      () => {
        this.fall();
        if (this.running()) {
          this.schedule();
        }
      },
      Math.max(90, 620 - this.lines() * 18),
    );
  }

  private land(): void {
    this.paint((row, column) => (this.board[row][column] = this.piece.color));
    this.player.hit('kick');
    const rest = this.board.filter((row) => row.some((cell) => !cell));
    const cleared = ROWS - rest.length;
    if (cleared) {
      this.board = [...this.empty().slice(0, cleared), ...rest];
      this.lines.update((lines) => lines + cleared);
      this.score.update((score) => score + [0, 100, 300, 500, 800][cleared]);
      this.best.update((best) => Math.max(best, this.score()));
      this.message.set(PRAISE[cleared]);
      this.player.notes([72, 76, 79, 84].slice(0, cleared + 1), 0.07);
      if (this.lines() >= 5) {
        this.stickers.award('blocks');
      }
    }
    this.spawn();
  }

  private spawn(): void {
    this.piece = this.next();
    this.next.set(PIECES[Math.floor(Math.random() * PIECES.length)]);
    this.x = Math.floor((COLUMNS - this.piece.cells[0].length) / 2);
    this.y = 0;
    if (!this.fits(this.piece.cells, this.x, this.y)) {
      clearTimeout(this.timer);
      this.running.set(false);
      this.message.set('BURIED IN HOMEWORK! Tell them the cat ate it.');
      this.player.crash();
    }
  }

  private fits(cells: number[][], x: number, y: number): boolean {
    return cells.every((row, dy) =>
      row.every(
        (cell, dx) => !cell || (x + dx >= 0 && x + dx < COLUMNS && y + dy < ROWS && !this.board[y + dy][x + dx]),
      ),
    );
  }

  private paint(visit: (row: number, column: number) => void): void {
    this.piece.cells.forEach((row, dy) =>
      row.forEach((cell, dx) => {
        if (cell) {
          visit(this.y + dy, this.x + dx);
        }
      }),
    );
  }

  private empty(): string[][] {
    return Array.from({ length: ROWS }, () => Array.from({ length: COLUMNS }, () => ''));
  }

  private draw(): void {
    const context = this.canvas().nativeElement.getContext('2d');
    if (!context) {
      return;
    }
    context.fillStyle = '#ffffee';
    context.fillRect(0, 0, COLUMNS * CELL, ROWS * CELL);
    context.fillStyle = '#99ccff';
    for (let row = 1; row < ROWS; row++) {
      context.fillRect(0, row * CELL - 1, COLUMNS * CELL, 1);
    }
    context.fillStyle = '#ff9999';
    context.fillRect(CELL * 1.5, 0, 1, ROWS * CELL);
    const block = (row: number, column: number, color: string) => {
      const left = column * CELL;
      const top = row * CELL;
      context.fillStyle = '#000000';
      context.fillRect(left, top, CELL, CELL);
      context.fillStyle = color;
      context.fillRect(left + 1, top + 1, CELL - 2, CELL - 2);
      context.fillStyle = 'rgba(255, 255, 255, 0.6)';
      context.fillRect(left + 1, top + 1, CELL - 2, 4);
      context.fillRect(left + 1, top + 1, 4, CELL - 2);
    };
    this.board.forEach((line, row) => line.forEach((color, column) => color && block(row, column, color)));
    if (this.running()) {
      this.paint((row, column) => block(row, column, this.piece.color));
    }
  }
}
