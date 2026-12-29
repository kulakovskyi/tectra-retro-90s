import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxToastService } from '@tectra-ng/ui/toast';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { RetroNavigationService } from '@retro-pages/shared/navigation';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { SITES } from '../../data/links-page.data';

@Component({
  selector: 'retro-links-page',
  imports: [PixelSpriteComponent, TxButton],
  templateUrl: './links-page.component.html',
  styleUrl: './links-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinksPageComponent {
  private readonly navigation = inject(RetroNavigationService);
  protected readonly sites = SITES;
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);

  protected open(name: string): void {
    this.player.beep(200, 0.25);
    this.toast.error(`${name}: error 404. The server is off for the night.`);
  }

  protected move(step: number): void {
    this.navigation.surf(step);
  }
}
