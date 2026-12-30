import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { EnumKeys } from '@shared/enums/keys';
import { LocalStorageService } from '@shared/services/local-storage.service';
import { jwtDecode } from 'jwt-decode';
import { IToken } from '../../modules/auth/interfaces/IToken.interface';
import { URL_ROUTES } from '@shared/const/url-routes';

/** Permite el acceso a una ruta solo si existe un token de sesión. */
export const authGuard: CanActivateFn = (route, state) => {
  const localStorage = inject(LocalStorageService);
  const router = inject(Router);
  const token = localStorage.getItem<string>(EnumKeys.TOKEN);

  if (!token) {
    localStorage.clear();
    router.navigate([URL_ROUTES.LOGIN]);
    return false;
  }

  const decodeToken = jwtDecode<IToken>(token)
  const currentDate = Math.floor(Date.now() / 1000);

  if (decodeToken.exp < currentDate) {
    localStorage.clear();
    router.navigate([URL_ROUTES.LOGIN]);
    return false;
  }

  return true;
};
