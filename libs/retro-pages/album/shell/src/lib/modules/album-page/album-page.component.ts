import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TxCarousel, TxCarouselItemTemplate } from '@tectra-ng/ui/carousel';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { PHOTOS } from '../../data/album-page.data';
import { SlowPhotoComponent } from '../slow-photo/slow-photo.component';

@Component({
  selector: 'retro-album-page',
  imports: [PixelSpriteComponent, SlowPhotoComponent, TxCarousel, TxCarouselItemTemplate],
  templateUrl: './album-page.component.html',
  styleUrl: './album-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlbumPageComponent {
  protected readonly page = signal(0);
  protected readonly photos = PHOTOS;
}
