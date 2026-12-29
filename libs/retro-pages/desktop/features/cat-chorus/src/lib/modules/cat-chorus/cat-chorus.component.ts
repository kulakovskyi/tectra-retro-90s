import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { DANCERS } from '../../data/cat-chorus.data';

@Component({
  selector: 'retro-chorus',
  imports: [PixelSpriteComponent],
  templateUrl: './cat-chorus.component.html',
  styleUrl: './cat-chorus.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class CatChorusComponent {
  protected readonly dancers = DANCERS;
}
