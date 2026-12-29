import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { FACES, MESSAGES, MINES, SIZE } from '../../data/minesweeper.data';
import { Cell, State } from '../../types/minesweeper.interface';

@Component({
  selector: 'retro-minesweeper',
  templateUrl: './minesweeper.component.html',
  styleUrl: './minesweeper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MinesweeperComponent {
  protected readonly faces = FACES;
  protected readonly messages = MESSAGES;
  protected readonly cells = signal<Cell[]>([]);
  protected readonly state = signal<State>('ready');
  protected readonly seconds = signal(0);
  protected readonly left = computed(() => MINES - this.cells().filter((cell) => cell.flag).length);
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);

  constructor() {
    this.restart();
    const timer = setInterval(() => {
      if (this.state() === 'playing') {
        this.seconds.update((seconds) => Math.min(999, seconds + 1));
      }
    }, 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected restart(): void {
    this.cells.set(
      Array.from({ length: SIZE * SIZE }, () => ({
        mine: false,
        open: false,
        flag: false,
        near: 0,
      })),
    );
    this.state.set('ready');
    this.seconds.set(0);
  }

  protected flag(index: number): void {
    if (this.over() || this.cells()[index].open) {
      return;
    }
    this.cells.update((cells) => cells.map((cell, at) => (at === index ? { ...cell, flag: !cell.flag } : cell)));
  }

  protected reveal(index: number): void {
    if (this.over() || this.cells()[index].flag || this.cells()[index].open) {
      return;
    }
    if (this.state() === 'ready') {
      this.plant(index);
      this.state.set('playing');
    }
    const cells = this.cells().map((cell) => ({ ...cell }));
    if (cells[index].mine) {
      cells.forEach((cell) => (cell.open ||= cell.mine));
      this.cells.set(cells);
      this.state.set('lost');
      this.player.crash();
      return;
    }
    const queue = [index];
    while (queue.length) {
      const at = queue.pop() as number;
      if (cells[at].open || cells[at].flag) {
        continue;
      }
      cells[at].open = true;
      if (cells[at].near === 0) {
        queue.push(...this.around(at));
      }
    }
    this.cells.set(cells);
    if (cells.every((cell) => cell.open || cell.mine)) {
      this.state.set('won');
      this.stickers.award('mines');
      this.player.notes([60, 64, 67, 72, 0, 67, 72]);
    } else {
      this.player.beep(620, 0.05);
    }
  }

  protected symbol(cell: Cell): string {
    if (cell.flag) {
      return '⚑';
    }
    if (!cell.open) {
      return '';
    }
    return cell.mine ? '✹' : cell.near ? String(cell.near) : '';
  }

  protected label(cell: Cell, index: number): string {
    const place = `Row ${Math.floor(index / SIZE) + 1}, column ${(index % SIZE) + 1}`;
    if (cell.flag) {
      return `${place}: flag`;
    }
    return cell.open ? `${place}: ${cell.mine ? 'mine' : cell.near}` : `${place}: closed`;
  }

  protected pad(value: number): string {
    return String(value).padStart(3, '0');
  }

  private over(): boolean {
    return this.state() === 'won' || this.state() === 'lost';
  }

  private plant(safe: number): void {
    const free = this.cells()
      .map((_, index) => index)
      .filter((index) => index !== safe && !this.around(safe).includes(index));
    const mines = new Set<number>();
    while (mines.size < MINES) {
      mines.add(free[Math.floor(Math.random() * free.length)]);
    }
    this.cells.update((cells) =>
      cells.map((cell, index) => ({
        ...cell,
        mine: mines.has(index),
        near: this.around(index).filter((other) => mines.has(other)).length,
      })),
    );
  }

  private around(index: number): number[] {
    const row = Math.floor(index / SIZE);
    const column = index % SIZE;
    const cells: number[] = [];
    for (let y = Math.max(0, row - 1); y <= Math.min(SIZE - 1, row + 1); y++) {
      for (let x = Math.max(0, column - 1); x <= Math.min(SIZE - 1, column + 1); x++) {
        if (y !== row || x !== column) {
          cells.push(y * SIZE + x);
        }
      }
    }
    return cells;
  }
}
