import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChaosService, EncodingService } from '@retro-pages/shared/chaos';
import { TxColorPicker } from '@tectra-ng/ui/color-picker';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxSlider } from '@tectra-ng/ui/slider';
import { ENCODINGS, PAPER_COLORS, TRAILS, WALLPAPERS } from '../../data/shell.data';
import { SiteSettingsService } from '../../services/site-settings.service';

@Component({
  selector: 'retro-site-settings',
  imports: [FormsModule, TxColorPicker, TxSelect, TxSlider],
  templateUrl: './site-settings.component.html',
  styleUrl: './site-settings.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteSettingsComponent {
  protected readonly wallpapers = WALLPAPERS;
  protected readonly encodings = ENCODINGS;
  protected readonly trails = TRAILS;
  protected readonly paperColors = PAPER_COLORS;
  protected readonly settings = inject(SiteSettingsService);
  protected readonly chaos = inject(ChaosService);
  protected readonly encoding = inject(EncodingService);
}
