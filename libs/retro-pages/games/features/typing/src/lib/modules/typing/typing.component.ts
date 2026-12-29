import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { FACES, WORDS } from '../../data/typing.data';
import { Faller } from '../../types/typing.interface';

@Component({
  selector: 'retro-typing',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxInput],
  templateUrl: './typing.component.html',
  styleUrl: './typing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypingComponent {
  protected readonly fallers = signal<Faller[]>([]);
  protected readonly score = signal(0);
  protected readonly best = storedSignal('typing-best', 0);
  protected readonly lives = signal(5);
  protected readonly running = signal(false);
  protected readonly typed = signal('');
  protected readonly message = signal('MAVIS KEVIN TEACHES TYPING. Words fall. Type them. No Enter needed.');
  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private timer: ReturnType<typeof setInterval> | undefined;
  private serial = 0;
  private wait = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected start(): void {
    clearInterval(this.timer);
    this.fallers.set([]);
    this.score.set(0);
    this.lives.set(5);
    this.typed.set('');
    this.wait = 0;
    this.running.set(true);
    this.message.set('GO GO GO!');
    setTimeout(() => this.field().nativeElement.focus());
    this.timer = setInterval(() => this.tick(), 50);
  }

  protected type(text: string): void {
    this.typed.set(text);
    const hit = this.fallers().find((item) => item.word === text.trim().toLowerCase());
    if (!hit) {
      return;
    }
    this.fallers.update((fallers) => fallers.filter((item) => item !== hit));
    this.score.update((score) => score + 1);
    this.best.update((best) => Math.max(best, this.score()));
    this.player.notes([79, 84], 0.05);
    setTimeout(() => this.typed.set(''));
    if (this.score() >= 15) {
      this.stickers.award('typist');
    }
  }

  private tick(): void {
    if (--this.wait <= 0) {
      this.wait = Math.max(18, 48 - this.score());
      const busy = this.fallers().map((item) => item.word);
      const free = WORDS.filter((word) => !busy.includes(word));
      this.fallers.update((fallers) => [
        ...fallers,
        {
          id: ++this.serial,
          word: free[Math.floor(Math.random() * free.length)],
          left: 2 + Math.random() * 66,
          top: -14,
          sprite: FACES[this.serial % FACES.length],
        },
      ]);
    }
    const speed = 0.42 + this.score() * 0.012;
    const moved = this.fallers().map((item) => ({ ...item, top: item.top + speed }));
    const landed = moved.filter((item) => item.top > 88);
    this.fallers.set(moved.filter((item) => item.top <= 88));
    if (!landed.length) {
      return;
    }
    this.lives.update((lives) => Math.max(0, lives - landed.length));
    this.player.crash();
    this.message.set(`“${landed[0].word}” hit the ground!`);
    if (!this.lives()) {
      clearInterval(this.timer);
      this.running.set(false);
      this.message.set(`${this.score()} words. Mavis Kevin says: use more than one finger.`);
    }
  }
}
