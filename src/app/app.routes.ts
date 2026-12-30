import { Routes } from '@angular/router';
import { AUTH, HOME } from '@shared/const/url-routes';
import { authGuard } from '@shared/guards/auth.guard';
import { noAuthGuard } from '@shared/guards/noAuth.guard';

export const routes: Routes = [
  {
    path: AUTH,
    loadChildren: () => import('./modules/auth/auth.routes').then((m) => m.authRoutes),
    canActivate: [noAuthGuard],
  },
  {
    path: HOME,
    loadComponent: () => import('./modules/home/home').then((c) => c.Home),
    canActivate: [authGuard],
  },
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components/page-not-found/page-not-found').then(c => c.PageNotFound),
  },
];
