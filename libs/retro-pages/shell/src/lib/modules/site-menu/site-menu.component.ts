import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RETRO_PAGES, RetroNavigationService } from '@retro-pages/shared/navigation';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { TxButton } from '@tectra-ng/ui/button';

@Component({
  selector: 'retro-site-menu',
  imports: [PixelSpriteComponent, TxButton],
  templateUrl: './site-menu.component.html',
  styleUrl: './site-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteMenuComponent {
  protected readonly pages = RETRO_PAGES;
  protected readonly navigation = inject(RetroNavigationService);
}
