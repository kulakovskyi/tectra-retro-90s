import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxTag } from '@tectra-ng/ui/tag';
import { BannerAdComponent } from '@retro-pages/shared/banner-ad';
import { RetroNavigationService } from '@retro-pages/shared/navigation';
import { FireLineComponent } from '@ui-kit/fire-line';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { NEWS, SHELF } from '../../data/home-page.data';

@Component({
  selector: 'retro-home-page',
  imports: [BannerAdComponent, FireLineComponent, PixelSpriteComponent, TxButton, TxTag],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  protected readonly navigation = inject(RetroNavigationService);
  protected readonly shelf = SHELF;
  protected readonly news = NEWS;
}
