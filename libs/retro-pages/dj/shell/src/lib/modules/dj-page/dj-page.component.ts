import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxKnob } from '@tectra-ng/ui/knob';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { PRESETS, ROWS, STEPS } from '../../data/dj-page.data';

@Component({
  selector: 'retro-dj-page',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxKnob],
  templateUrl: './dj-page.component.html',
  styleUrl: './dj-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DjPageComponent {
  protected readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  protected readonly steps = Array.from({ length: STEPS }, (_, step) => step);
  protected readonly rows = ROWS;
  protected readonly pattern = storedSignal<string[]>('beat', PRESETS['euro']);
  protected readonly bpm = signal(132);
  protected readonly playing = signal(false);
  protected readonly position = signal(0);
  protected readonly patience = signal('still asleep');
  private timer: ReturnType<typeof setInterval> | undefined;
  private nextTime = 0;
  private step = 0;
  private bars = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected start(): void {
    this.player.stop();
    this.step = 0;
    this.bars = 0;
    this.nextTime = this.player.now() + 0.08;
    this.playing.set(true);
    this.timer = setInterval(() => this.schedule(), 30);
  }

  protected stop(): void {
    clearInterval(this.timer);
    this.playing.set(false);
    this.patience.set('relieved');
  }

  protected toggle(line: number, step: number): void {
    const on = this.pattern()[line][step] !== 'x';
    this.pattern.update((pattern) =>
      pattern.map((row, index) => (index === line ? row.slice(0, step) + (on ? 'x' : '.') + row.slice(step + 1) : row)),
    );
    if (on && !this.playing()) {
      this.player.hit(this.rows[line].id);
    }
  }

  protected load(name: string): void {
    this.pattern.set([...PRESETS[name]]);
  }

  protected mess(): void {
    this.pattern.set(this.rows.map(() => this.steps.map(() => (Math.random() < 0.28 ? 'x' : '.')).join('')));
  }

  protected empty(): void {
    this.pattern.set(this.rows.map(() => '.'.repeat(STEPS)));
  }

  private schedule(): void {
    const now = this.player.now();
    if (this.nextTime < now) {
      this.nextTime = now + 0.04;
    }
    while (this.nextTime < now + 0.12) {
      this.pattern().forEach((row, line) => {
        if (row[this.step] === 'x') {
          this.player.hit(this.rows[line].id, this.nextTime);
        }
      });
      this.position.set(this.step);
      this.step = (this.step + 1) % STEPS;
      this.nextTime += 60 / this.bpm() / 4;
      if (this.step === 0) {
        this.bars++;
        if (this.bars === 12) {
          this.stickers.award('dj');
        }
        this.patience.set(
          this.bars < 3
            ? 'awake'
            : this.bars < 7
              ? 'banging on the wall'
              : this.bars < 12
                ? 'calling your mom'
                : 'DANCING!!!',
        );
      }
    }
  }
}
