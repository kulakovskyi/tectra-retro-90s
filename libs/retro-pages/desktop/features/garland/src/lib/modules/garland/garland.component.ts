import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'retro-garland',
  templateUrl: './garland.component.html',
  styleUrl: './garland.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class GarlandComponent {
  protected readonly colors = ['#ff0000', '#ffff00', '#00ff00', '#00ccff', '#ff00ff'];
  protected readonly bulbs = Array.from({ length: 34 }, (_, index) => index);
}
