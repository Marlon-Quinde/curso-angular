import { Routes } from "@angular/router";
import { Login } from "./login/login";
import { RecoveryPassword } from "./recovery-password/recovery-password";

export const authRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(m => m.Login),
  },
  {
    path: 'recovery-password',
    loadComponent: () => import('./recovery-password/recovery-password').then(m => m.RecoveryPassword),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
];
