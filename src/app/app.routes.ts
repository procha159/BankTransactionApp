import { Routes } from '@angular/router';
import { sessionGuard } from './session/session.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./landing/landing').then((m) => m.Landing),
  },
  {
    path: 'dashboard',
    canActivate: [sessionGuard],
    loadComponent: () => import('./dashboard/dashboard').then((m) => m.Dashboard),
  },
];
