import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { FireLineComponent } from '@ui-kit/fire-line';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { AWARDS } from '../../data/awards-page.data';

@Component({
  selector: 'retro-awards-page',
  imports: [FireLineComponent, FormsModule, PixelSpriteComponent, TxButton, TxInput],
  templateUrl: './awards-page.component.html',
  styleUrl: './awards-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AwardsPageComponent {
  protected readonly awards = AWARDS;
  protected readonly name = signal('');
  protected readonly winner = signal('');
  protected readonly ready = computed(() => this.name().trim().length > 0);
  private readonly player = inject(ChipPlayerService);

  protected give(): void {
    this.winner.set(this.name().trim());
    this.player.notes([60, 60, 60, 65, 69, 72], 0.14);
  }
}
