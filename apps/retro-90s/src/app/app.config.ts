import { ApplicationConfig } from '@angular/core';
import { provideRetroCore } from '@retro-pages/shared/app-core';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = { providers: [provideRetroCore({ routes: appRoutes })] };
