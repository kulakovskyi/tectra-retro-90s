import { ChangeDetectionStrategy, Component, effect, inject, untracked } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BuddyComponent } from '@retro-pages/desktop/buddy';
import { CatChorusComponent } from '@retro-pages/desktop/cat-chorus';
import { CursorTrailComponent } from '@retro-pages/desktop/cursor-trail';
import { GarlandComponent } from '@retro-pages/desktop/garland';
import { PagerComponent } from '@retro-pages/desktop/pager';
import { PollComponent } from '@retro-pages/desktop/poll';
import { PopupAdsComponent } from '@retro-pages/desktop/popup-ads';
import { SpinCubeComponent } from '@retro-pages/desktop/spin-cube';
import { SpinningGlobeComponent } from '@retro-pages/desktop/spinning-globe';
import { SplashComponent } from '@retro-pages/desktop/splash';
import { TaskbarComponent } from '@retro-pages/desktop/taskbar';
import { WebcamComponent } from '@retro-pages/desktop/webcam';
import { WinlampComponent } from '@retro-pages/desktop/winlamp';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { BannerAdComponent } from '@retro-pages/shared/banner-ad';
import { ChaosService, EncodingService } from '@retro-pages/shared/chaos';
import { RETRO_PAGES, RetroNavigationService } from '@retro-pages/shared/navigation';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { FireLineComponent } from '@ui-kit/fire-line';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { WordArtComponent } from '@ui-kit/word-art';
import { TxAnalogClock } from '@tectra-ng/ui/analog-clock';
import { TxCountdown } from '@tectra-ng/ui/countdown';
import { TxToast, TxToastService } from '@tectra-ng/ui/toast';
import { SiteIdleService } from '../../services/site-idle.service';
import { SiteSessionService } from '../../services/site-session.service';
import { SiteSettingsService } from '../../services/site-settings.service';
import { SiteSurprisesService } from '../../services/site-surprises.service';
import { TitleTickerService } from '../../services/title-ticker.service';
import { EffectsStageComponent } from '../effects-stage/effects-stage.component';
import { ProgramsStageComponent } from '../programs-stage/programs-stage.component';
import { SiteFooterComponent } from '../site-footer/site-footer.component';
import { SiteMenuComponent } from '../site-menu/site-menu.component';
import { SiteSettingsComponent } from '../site-settings/site-settings.component';
import { VacancyWallComponent } from '../vacancy-wall/vacancy-wall.component';
import { VisitorCounterComponent } from '../visitor-counter/visitor-counter.component';

@Component({
  selector: 'retro-layout',
  imports: [
    BannerAdComponent,
    BuddyComponent,
    CatChorusComponent,
    CursorTrailComponent,
    EffectsStageComponent,
    FireLineComponent,
    GarlandComponent,
    PagerComponent,
    PixelSpriteComponent,
    PollComponent,
    PopupAdsComponent,
    ProgramsStageComponent,
    RouterOutlet,
    SiteFooterComponent,
    SiteMenuComponent,
    SiteSettingsComponent,
    SpinCubeComponent,
    SpinningGlobeComponent,
    SplashComponent,
    TaskbarComponent,
    TxAnalogClock,
    TxCountdown,
    TxToast,
    VacancyWallComponent,
    VisitorCounterComponent,
    WebcamComponent,
    WinlampComponent,
    WordArtComponent,
  ],
  templateUrl: './retro-layout.component.html',
  styleUrl: './retro-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [SiteSessionService, SiteSettingsService, SiteIdleService, SiteSurprisesService, TitleTickerService],
  host: {
    '(document:contextmenu)': 'forbidCopy($event)',
    '(document:pointermove)': 'idle.stir()',
    '(document:pointerdown)': 'idle.stir()',
    '(document:keydown)': 'idle.stir()',
  },
})
export class RetroLayoutComponent {
  protected readonly newYear = new Date(new Date().getFullYear() + 1, 0, 1);
  protected readonly session = inject(SiteSessionService);
  protected readonly settings = inject(SiteSettingsService);
  protected readonly idle = inject(SiteIdleService);
  protected readonly chaos = inject(ChaosService);
  private readonly navigation = inject(RetroNavigationService);
  private readonly encoding = inject(EncodingService);
  private readonly stickers = inject(StickerBookService);
  private readonly player = inject(ChipPlayerService);
  private readonly toast = inject(TxToastService);

  constructor() {
    inject(SiteSurprisesService);
    inject(TitleTickerService);
    effect(() => {
      const page = this.navigation.page();
      const entered = this.session.entered();
      untracked(() => this.arrive(page, entered));
    });
  }

  protected forbidCopy(event: Event): void {
    event.preventDefault();
    this.player.beep(160, 0.3);
    this.toast.error('COPYING IS FORBIDDEN!!! I will tell your internet provider!');
  }

  private arrive(page: string, entered: boolean): void {
    this.encoding.restore();
    if (this.chaos.era() === 'stone') {
      setTimeout(() => this.encoding.apply('caveman'), 60);
    }
    if (entered) {
      this.stickers.visit(page, RETRO_PAGES.length);
    }
  }
}
