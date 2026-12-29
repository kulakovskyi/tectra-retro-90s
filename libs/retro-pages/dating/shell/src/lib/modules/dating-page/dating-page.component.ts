import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxToastService } from '@tectra-ng/ui/toast';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { PROFILES } from '../../data/dating-page.data';
import { Profile } from '../../types/dating-page.interface';

@Component({
  selector: 'retro-dating-page',
  imports: [PixelSpriteComponent, TxButton, TxTag],
  templateUrl: './dating-page.component.html',
  styleUrl: './dating-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatingPageComponent {
  protected readonly index = signal(0);
  protected readonly profile = computed(() => PROFILES[this.index()] ?? null);
  protected readonly matches = storedSignal<string[]>('friends', []);
  protected readonly friends = computed(() => PROFILES.filter((person) => this.matches().includes(person.name)));
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);

  protected pass(): void {
    this.player.notes([55, 50], 0.1);
    this.index.update((index) => index + 1);
  }

  protected like(person: Profile): void {
    this.index.update((index) => index + 1);
    if (!person.line) {
      this.player.hit('meow');
      this.toast.error('Mittens read your message and pushed it off the table.');
      return;
    }
    this.player.notes([67, 71, 74, 79], 0.09, 'triangle');
    this.toast.success(`IT IS A MATCH! ${person.name} likes you too!`);
    if (!this.matches().includes(person.name)) {
      this.matches.update((matches) => [...matches, person.name]);
    }
    if (this.matches().length >= 3) {
      this.stickers.award('match');
    }
  }
}
