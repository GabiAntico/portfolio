import { Routes } from '@angular/router';
import { LocaleRedirect } from './core/i18n/locale-redirect';
import { localeGuard } from './core/i18n/locale.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: LocaleRedirect },
  {
    path: ':lang',
    canMatch: [localeGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
