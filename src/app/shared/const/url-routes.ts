// ? app.routes.ts
// ! Rutas principal
export const AUTH = 'auth';
export const HOME = 'home';

// ? auth.routes.ts.
// ! Rutas de autenticación
export const LOGIN = 'login';
export const REGISTER = 'register';
export const RECOVERY_PASSWORD = 'recovery-password';
export const RESET_PASSWORD = 'reset-password';

export const URL_ROUTES = {
  LOGIN: `/${AUTH}/${LOGIN}`,
  REGISTER: `/${AUTH}/${REGISTER}`,
  RECOVERY_PASSWORD: `/${AUTH}/${RECOVERY_PASSWORD}`,
  RESET_PASSWORD: `/${AUTH}/${RESET_PASSWORD}`,
  HOME: `/${HOME}`,
}
