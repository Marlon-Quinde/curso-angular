import { Routes } from "@angular/router";
import { LOGIN, RECOVERY_PASSWORD, REGISTER, RESET_PASSWORD } from "@shared/const/url-routes";
import { recoveryPasswordGuard } from "./guards/recoveryPassword.guard";

export const authRoutes: Routes = [
  {
    path: LOGIN,
    loadComponent: () => import('./pages/login/login').then(c => c.Login),
  },
  {
    path: RECOVERY_PASSWORD,
    loadComponent: () => import('./pages/recovery-password/recovery-password').then(c => c.RecoveryPassword),
  },
  {
    path: RESET_PASSWORD,
    loadComponent: () => import('./pages/reset-password/reset-password').then(c => c.ResetPassword),
    canActivate: [recoveryPasswordGuard],
  },
  {
    path: REGISTER,
    loadComponent: () => import('./pages/register/register').then(c => c.Register),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: () => import('@shared/components/page-not-found/page-not-found').then(c => c.PageNotFound),
  },
];
