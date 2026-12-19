import { Routes } from "@angular/router";

export const authRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(c => c.Login),
  },
  {
    path: 'recovery-password',
    loadComponent: () => import('./pages/recovery-password/recovery-password').then(c => c.RecoveryPassword),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then(c => c.Register),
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
