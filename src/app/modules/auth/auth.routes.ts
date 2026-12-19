import { Routes } from "@angular/router";

export const authRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(c => c.Login),
  },
  {
    path: 'recovery-password',
    loadComponent: () => import('./recovery-password/recovery-password').then(c => c.RecoveryPassword),
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register').then(c => c.Register),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: () => import('../../shared/components/page-not-found/page-not-found').then(c => c.PageNotFound),
  },
];
