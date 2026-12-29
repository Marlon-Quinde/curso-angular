import { inject } from '@angular/core';
import type { CanActivateFn } from '@angular/router';
import { LocalStorageService } from '@shared/services/local-storage.service';

/** Permite el acceso a una ruta solo si existe un token de sesión. */
export const authGuard: CanActivateFn = (route, state) => {
  const localStorage = inject(LocalStorageService);

  const token = localStorage.getItem<string>('token');

  if (!token) {
    return false;
  }

  return true;
};
