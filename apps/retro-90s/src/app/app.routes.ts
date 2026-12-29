import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  { path: '', loadChildren: () => import('@retro-pages/shell').then((m) => m.RETRO_ROUTES) },
];
