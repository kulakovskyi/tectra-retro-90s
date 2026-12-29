import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { JOKES } from '../../data/jokes-page.data';

@Component({
  selector: 'retro-jokes-page',
  imports: [PixelSpriteComponent, TxButton],
  templateUrl: './jokes-page.component.html',
  styleUrl: './jokes-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JokesPageComponent {
  private readonly player = inject(ChipPlayerService);
  private readonly index = signal(0);
  protected readonly laughs = signal(0);
  protected readonly joke = computed(() => JOKES[this.index()]);

  protected next(): void {
    this.index.update((index) => (index + 1) % JOKES.length);
    this.laughs.set(0);
  }

  protected laugh(): void {
    this.laughs.update((count) => Math.min(count + 1, 40));
    this.player.beep(500 + this.laughs() * 40, 0.15);
  }
}
