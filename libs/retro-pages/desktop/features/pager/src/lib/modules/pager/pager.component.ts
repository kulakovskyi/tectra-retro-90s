import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { MESSAGES, REPLIES } from '../../data/pager.data';

@Component({
  selector: 'retro-pager',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxInput],
  templateUrl: './pager.component.html',
  styleUrl: './pager.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PagerComponent {
  protected readonly open = signal(false);
  protected readonly unread = signal(0);
  protected readonly draft = signal('');
  protected readonly talk = signal<{ text: string; mine: boolean }[]>([]);
  private readonly player = inject(ChipPlayerService);
  private readonly timers: ReturnType<typeof setTimeout>[] = [];
  private sent = 0;
  private replied = 0;

  constructor() {
    const timer = setInterval(() => this.nag(), 24000);
    this.timers.push(setTimeout(() => this.nag(), 15000));
    inject(DestroyRef).onDestroy(() => {
      clearInterval(timer);
      this.timers.forEach((pending) => clearTimeout(pending));
    });
  }

  protected read(): void {
    this.open.set(true);
    this.unread.set(0);
  }

  protected send(): void {
    const text = this.draft().trim();
    if (!text) {
      return;
    }
    this.add(text, true);
    this.draft.set('');
    this.timers.push(setTimeout(() => this.receive(REPLIES[this.replied++ % REPLIES.length]), 1200));
  }

  private nag(): void {
    if (this.sent < MESSAGES.length) {
      this.receive(MESSAGES[this.sent++]);
    }
  }

  private receive(text: string): void {
    this.add(text, false);
    this.player.notes([79, 72], 0.13, 'triangle');
    if (!this.open()) {
      this.unread.update((count) => count + 1);
    }
  }

  private add(text: string, mine: boolean): void {
    this.talk.update((talk) => [{ text, mine }, ...talk]);
  }
}
