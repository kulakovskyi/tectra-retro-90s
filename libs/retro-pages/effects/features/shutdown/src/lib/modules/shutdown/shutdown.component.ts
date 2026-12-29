import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';

@Component({
  selector: 'retro-shutdown',
  imports: [TxButton],
  templateUrl: './shutdown.component.html',
  styleUrl: './shutdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShutdownComponent {
  readonly restarted = output<void>();
}
