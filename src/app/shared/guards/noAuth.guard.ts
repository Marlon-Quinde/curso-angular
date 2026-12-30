import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { URL_ROUTES } from '@shared/const/url-routes';
import { EnumKeys } from '@shared/enums/keys';
import { LocalStorageService } from '@shared/services/local-storage.service';
import { jwtDecode } from 'jwt-decode';
import { IToken } from '../../modules/auth/interfaces/IToken.interface';

export const noAuthGuard: CanActivateFn = (route, state) => {
  const localStorage = inject(LocalStorageService);
  const router = inject(Router);
  const token = localStorage.getItem<string>(EnumKeys.TOKEN);

  if (token) {
    const decodeToken = jwtDecode<IToken>(token)
    const currentDate = Math.floor(Date.now() / 1000);
    if (decodeToken.exp > currentDate) {
      router.navigate([URL_ROUTES.HOME]);
      return false;
    }
    localStorage.clear();
  }
  return true;
};
