import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AbductionComponent } from '@retro-pages/effects/abduction';
import { BlueScreenComponent } from '@retro-pages/effects/blue-screen';
import { CheatsComponent } from '@retro-pages/effects/cheats';
import { ClickBangComponent } from '@retro-pages/effects/click-bang';
import { DefragComponent } from '@retro-pages/effects/defrag';
import { DesktopCatComponent } from '@retro-pages/effects/desktop-cat';
import { FireworksComponent } from '@retro-pages/effects/fireworks';
import { FloodComponent } from '@retro-pages/effects/flood';
import { FlyersComponent } from '@retro-pages/effects/flyers';
import { MittenzillaComponent } from '@retro-pages/effects/mittenzilla';
import { ScreensaverComponent } from '@retro-pages/effects/screensaver';
import { ShutdownComponent } from '@retro-pages/effects/shutdown';
import { SlimeComponent } from '@retro-pages/effects/slime';
import { SnowComponent } from '@retro-pages/effects/snow';
import { WindowStormComponent } from '@retro-pages/effects/window-storm';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { TxToastService } from '@tectra-ng/ui/toast';

@Component({
  selector: 'retro-effects-stage',
  imports: [
    AbductionComponent,
    BlueScreenComponent,
    CheatsComponent,
    ClickBangComponent,
    DefragComponent,
    DesktopCatComponent,
    FireworksComponent,
    FloodComponent,
    FlyersComponent,
    MittenzillaComponent,
    ScreensaverComponent,
    ShutdownComponent,
    SlimeComponent,
    SnowComponent,
    WindowStormComponent,
  ],
  templateUrl: './effects-stage.component.html',
  styleUrl: './effects-stage.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EffectsStageComponent {
  protected readonly chaos = inject(ChaosService);
  private readonly player = inject(ChipPlayerService);
  private readonly toast = inject(TxToastService);

  protected recover(message: string): void {
    this.chaos.show.set('none');
    this.player.notes([60, 67, 72, 76, 79], 0.12, 'triangle');
    this.toast.info(message);
  }
}
