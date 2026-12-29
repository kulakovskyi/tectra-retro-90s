import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { FLYERS } from '../../data/flyers.data';

@Component({
  selector: 'retro-flyers',
  imports: [PixelSpriteComponent],
  templateUrl: './flyers.component.html',
  styleUrl: './flyers.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class FlyersComponent {
  protected readonly flyers = FLYERS;
}
