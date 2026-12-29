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
import { drawSprite, PixelSpriteName } from '@ui-kit/pixel-sprite';
import { CELL, COLUMNS, KEYS, ROWS, WIDTH } from '../../data/highway.data';
import { Lane } from '../../types/highway.interface';

@Component({
  selector: 'retro-highway',
  imports: [TxButton],
  templateUrl: './highway.component.html',
  styleUrl: './highway.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'press($event)' },
})
export class HighwayComponent {
  protected readonly keys = KEYS;
  protected readonly running = signal(false);
  protected readonly delivered = signal(0);
  protected readonly level = signal(1);
  protected readonly lives = signal(3);
  protected readonly message = signal('Carry 3 e-mails across the information superhighway. Arrow keys.');
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private lanes: Lane[] = this.traffic();
  private x = 6;
  private y = ROWS - 1;
  private frame = 0;
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    afterNextRender(() => this.draw());
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected start(): void {
    clearInterval(this.timer);
    this.delivered.set(0);
    this.level.set(1);
    this.lives.set(3);
    this.lanes = this.traffic();
    this.home();
    this.running.set(true);
    this.message.set('Look left. Look right. Look at the skeletons.');
    this.timer = setInterval(() => this.tick(), 30);
  }

  protected press(event: KeyboardEvent): void {
    const key = this.keys.find((item) => item.id === event.key);
    if (key && this.running()) {
      event.preventDefault();
      this.hop(key.x, key.y);
    }
  }

  protected hop(x: number, y: number): void {
    if (!this.running()) {
      return;
    }
    this.x = Math.max(0, Math.min(COLUMNS - 1, this.x + x));
    this.y = Math.max(0, Math.min(ROWS - 1, this.y + y));
    this.player.beep(540 + (ROWS - this.y) * 40, 0.04);
    if (this.y === 0) {
      this.arrive();
    }
  }

  private arrive(): void {
    this.delivered.update((delivered) => delivered + 1);
    this.player.notes([72, 76, 79], 0.07);
    this.home();
    if (this.delivered() < 3) {
      this.message.set('You have delivered mail! It was a chain letter.');
      return;
    }
    this.stickers.award('highway');
    this.delivered.set(0);
    this.level.update((level) => level + 1);
    this.lanes.forEach((lane) => (lane.speed *= 1.25));
    this.message.set(`LEVEL ${this.level()}! The highway got a faster modem.`);
  }

  private home(): void {
    this.x = 6;
    this.y = ROWS - 1;
  }

  private tick(): void {
    this.frame++;
    for (const lane of this.lanes) {
      lane.cars = lane.cars.map((car) => {
        const next = car + lane.speed;
        return next > WIDTH + 60 ? -90 : next < -90 ? WIDTH + 60 : next;
      });
      const left = this.x * CELL + 8;
      if (lane.row === this.y && lane.cars.some((car) => car < left + CELL - 16 && car + lane.width > left)) {
        this.crash(lane.sprite);
        break;
      }
    }
    this.draw();
  }

  private crash(sprite: PixelSpriteName): void {
    this.lives.update((lives) => lives - 1);
    this.player.crash();
    this.home();
    if (this.lives() > 0) {
      this.message.set(
        `SPLAT! Run over by ${sprite === 'disk' ? 'a floppy' : sprite === 'iron' ? 'an iron' : 'a ' + sprite}.`,
      );
      return;
    }
    clearInterval(this.timer);
    this.running.set(false);
    this.message.set('ROADKILL ON THE INFORMATION SUPERHIGHWAY. Mail returned to sender.');
  }

  private traffic(): Lane[] {
    const lane = (row: number, speed: number, sprite: PixelSpriteName, width: number, count: number): Lane => ({
      row,
      speed,
      sprite,
      width,
      cars: Array.from({ length: count }, (_, index) => index * ((WIDTH + 150) / count) + row * 17),
    });
    return [
      lane(1, 2.4, 'saucer', 48, 3),
      lane(2, -1.7, 'iron', 60, 3),
      lane(3, 1.4, 'skull', 36, 4),
      lane(5, -2.6, 'pigeon', 48, 3),
      lane(6, 1.9, 'computer', 48, 3),
      lane(7, -1.3, 'disk', 36, 4),
      lane(8, 1.1, 'joker', 36, 3),
    ];
  }

  private draw(): void {
    const context = this.canvas().nativeElement.getContext('2d');
    if (!context) {
      return;
    }
    for (let row = 0; row < ROWS; row++) {
      context.fillStyle = row === 0 ? '#00aa00' : row === 4 || row === ROWS - 1 ? '#9933cc' : '#333333';
      context.fillRect(0, row * CELL, WIDTH, CELL);
      if ([2, 3, 6, 7, 8].includes(row)) {
        context.fillStyle = '#ffff00';
        for (let dash = 0; dash < WIDTH; dash += 44) {
          context.fillRect(dash, row * CELL - 2, 24, 3);
        }
      }
    }
    for (let box = 1; box < COLUMNS; box += 3) {
      drawSprite(context, 'house', box * CELL, 2, 3, Math.floor(this.frame / 16) % 2);
    }
    const frame = Math.floor(this.frame / 9) % 2;
    this.lanes.forEach((lane) =>
      lane.cars.forEach((car) => drawSprite(context, lane.sprite, Math.round(car), lane.row * CELL + 3, 3, frame)),
    );
    context.fillStyle = 'rgba(255, 255, 0, 0.35)';
    context.fillRect(this.x * CELL, this.y * CELL, CELL, CELL);
    drawSprite(context, 'mail', this.x * CELL + 1, this.y * CELL + 1, 3, frame);
  }
}
