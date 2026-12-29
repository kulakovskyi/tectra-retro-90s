import { EnvironmentProviders, makeEnvironmentProviders, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService, EncodingService } from '@retro-pages/shared/chaos';
import { RetroNavigationService } from '@retro-pages/shared/navigation';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { provideTectra } from '@tectra-ng/core/config';
import { TX_ICONS, provideTxIcons } from '@tectra-ng/icons';
import { RETRO_PRESET } from '../data/retro-preset.data';
import { RetroCoreOptions } from '../types/app-core.interface';

export function provideRetroCore({ routes }: RetroCoreOptions): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideZonelessChangeDetection(),
    provideRouter(routes, withHashLocation()),
    provideTectra({ preset: RETRO_PRESET }),
    provideTxIcons(TX_ICONS),
    ChipPlayerService,
    StickerBookService,
    EncodingService,
    ChaosService,
    RetroNavigationService,
  ]);
}
