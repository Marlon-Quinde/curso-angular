import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { URL_ROUTES } from '@shared/const/url-routes';
import { EnumKeys } from '@shared/enums/keys';
import { LocalStorageService } from '@shared/services/local-storage.service';

export const recoveryPasswordGuard: CanActivateFn = (route, state) => {
  const localStorage = inject(LocalStorageService);
  const router = inject(Router);
  const userName = localStorage.getItem(EnumKeys.RECOVERY_PASSWORD_USERNAME);
  if (!userName) {
    router.navigate([URL_ROUTES.LOGIN]);
    return false;
  }
  return true;
};
