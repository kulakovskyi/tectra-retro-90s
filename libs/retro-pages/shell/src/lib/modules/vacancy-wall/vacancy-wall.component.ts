import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { VACANCIES } from '../../data/shell.data';

@Component({
  selector: 'retro-vacancy-wall',
  imports: [PixelSpriteComponent],
  templateUrl: './vacancy-wall.component.html',
  styleUrl: './vacancy-wall.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class VacancyWallComponent {
  protected readonly vacancies = VACANCIES;
}
