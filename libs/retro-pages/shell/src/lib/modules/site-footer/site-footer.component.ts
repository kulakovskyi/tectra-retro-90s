import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ChaosService } from '@retro-pages/shared/chaos';
import { TxButton } from '@tectra-ng/ui/button';
import { SITE_BADGES } from '../../data/shell.data';

@Component({
  selector: 'retro-site-footer',
  imports: [TxButton],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooterComponent {
  protected readonly badges = SITE_BADGES;
  protected readonly chaos = inject(ChaosService);
}
