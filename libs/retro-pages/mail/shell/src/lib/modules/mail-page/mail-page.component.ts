import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxToastService } from '@tectra-ng/ui/toast';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { LETTERS } from '../../data/mail-page.data';
import { Letter } from '../../types/mail-page.interface';

@Component({
  selector: 'retro-mail-page',
  imports: [PixelSpriteComponent, TxButton, TxProgressBar, TxTag],
  templateUrl: './mail-page.component.html',
  styleUrl: './mail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MailPageComponent {
  protected readonly read = storedSignal<string[]>('mail-read', []);
  protected readonly current = signal<Letter | null>(null);
  protected readonly sending = signal<number | null>(null);
  private readonly deleted = storedSignal<string[]>('mail-deleted', []);
  protected readonly inbox = computed(() => LETTERS.filter((letter) => !this.deleted().includes(letter.id)));
  protected readonly unread = computed(() => this.inbox().filter((letter) => !this.read().includes(letter.id)).length);
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);
  private readonly chaos = inject(ChaosService);
  private readonly stickers = inject(StickerBookService);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected show(letter: Letter): void {
    clearInterval(this.timer);
    this.sending.set(null);
    this.current.set(letter);
    if (!this.read().includes(letter.id)) {
      this.read.update((read) => [...read, letter.id]);
    }
    this.player.beep(660, 0.05);
  }

  protected check(): void {
    this.player.modem();
    if (this.deleted().length) {
      this.deleted.set([]);
      this.read.set([]);
      this.toast.info('Everything you deleted came back. That is how mail works.');
    } else {
      this.toast.info('No new mail. Dave is typing with one finger.');
    }
  }

  protected remove(letter: Letter): void {
    this.deleted.update((deleted) => [...deleted, letter.id]);
    this.current.set(null);
    this.player.hit('snare');
    if (letter.id === 'chain') {
      this.toast.warn('You broke the chain. Bon jour, Mittens.');
      this.chaos.quake();
    }
  }

  protected act(letter: Letter): void {
    if (letter.action === 'open') {
      this.chaos.runVirus();
      return;
    }
    this.sending.set(0);
    this.timer = setInterval(() => {
      this.sending.update((percent) => Math.min(100, (percent ?? 0) + 5));
      if (this.sending() !== 100) {
        return;
      }
      clearInterval(this.timer);
      this.sending.set(null);
      this.player.notes([76, 79, 84], 0.08);
      if (letter.action === 'forward') {
        this.toast.success('Sent to 10 friends! You now have 0 friends.');
        this.stickers.award('spam');
      } else {
        this.toast.success(`Reply sent. ${letter.from} will get it by Thursday.`);
      }
    }, 110);
  }
}
