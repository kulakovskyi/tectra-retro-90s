import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { FACES } from '../../data/spin-cube.data';

@Component({
  selector: 'retro-cube',
  imports: [PixelSpriteComponent],
  templateUrl: './spin-cube.component.html',
  styleUrl: './spin-cube.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class SpinCubeComponent {
  protected readonly faces = FACES;
}
