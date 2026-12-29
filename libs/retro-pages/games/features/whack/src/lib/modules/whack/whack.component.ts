import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { CRIES, SECONDS } from '../../data/whack.data';

@Component({
  selector: 'retro-whack',
  imports: [PixelSpriteComponent, TxButton, TxProgressBar],
  templateUrl: './whack.component.html',
  styleUrl: './whack.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhackComponent {
  protected readonly holes = Array.from({ length: 9 }, (_, index) => index);
  protected readonly up = signal(-1);
  protected readonly cat = signal(false);
  protected readonly score = signal(0);
  protected readonly time = signal(0);
  protected readonly best = storedSignal('whack-best', 0);
  protected readonly message = signal('Whack Clipster. Do NOT whack Mittens (−3).');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private clock: ReturnType<typeof setInterval> | undefined;
  private popTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.halt());
  }

  protected label(hole: number): string {
    const inside = this.up() !== hole ? 'empty' : this.cat() ? 'Mittens' : 'Clipster';
    return `Hole ${hole + 1}: ${inside}`;
  }

  protected start(): void {
    this.halt();
    this.score.set(0);
    this.time.set(SECONDS);
    this.message.set('BONK!!!');
    this.clock = setInterval(() => {
      this.time.update((time) => time - 1);
      if (this.time() <= 0) {
        this.finish();
      }
    }, 1000);
    this.pop();
  }

  protected hit(hole: number): void {
    if (!this.time() || this.up() !== hole) {
      return;
    }
    if (this.cat()) {
      this.score.update((score) => Math.max(0, score - 3));
      this.message.set('MEOW!!! Shame on you!');
      this.player.hit('meow');
    } else {
      this.score.update((score) => score + 1);
      this.message.set(CRIES[this.score() % CRIES.length]);
      this.player.hit('kick');
      this.player.beep(700, 0.06);
    }
    if (this.score() >= 15) {
      this.stickers.award('whack');
    }
    this.pop();
  }

  private pop(): void {
    clearTimeout(this.popTimer);
    let next = this.up();
    while (next === this.up()) {
      next = Math.floor(Math.random() * 9);
    }
    this.up.set(next);
    this.cat.set(Math.random() < 0.18);
    this.popTimer = setTimeout(() => this.pop(), Math.max(480, 1100 - this.score() * 25));
  }

  private finish(): void {
    this.halt();
    this.best.update((best) => Math.max(best, this.score()));
    this.message.set(`Time! ${this.score()} whacked. Clipster: “Would you like to try again?”`);
    this.player.notes([72, 67, 64, 60], 0.12);
  }

  private halt(): void {
    clearInterval(this.clock);
    clearTimeout(this.popTimer);
    this.time.set(0);
    this.up.set(-1);
  }
}
