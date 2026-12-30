import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ButtonBootcamp } from '@shared/components/button-bootcamp/button-bootcamp';
import { InputBootcamp } from '@shared/components/input-bootcamp/input-bootcamp';
import { URL_ROUTES } from '@shared/const/url-routes';
import { ToastBootcampService } from '@shared/services/toast-bootcamp.service';
import { IResetPasswordUser } from '../../interfaces/IResetPasswordUser.interface';
import { AuthService } from '../../services/auth.service';
import { EnumKeys } from '@shared/enums/keys';
import { LocalStorageService } from '@shared/services/local-storage.service';

/** Pantalla para restablecer la contraseña con un código de verificación. */
@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [ReactiveFormsModule, InputBootcamp, ButtonBootcamp, RouterLink],
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  private readonly _toast = inject(ToastBootcampService);
  private readonly _router = inject(Router);
  private readonly _route = inject(ActivatedRoute);
  private readonly _authService = inject(AuthService);
  private readonly _localStorage = inject(LocalStorageService);

  protected readonly urlRoutes = URL_ROUTES;
  formResetPassword = this.createFormResetPassword();

  /** Crea el formulario para restablecer la contraseña con sus validaciones. */
  createFormResetPassword() {
    const userName = this._route.snapshot.queryParamMap.get('userName') ?? '';

    return new FormGroup({
      userName: new FormControl(userName, {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(100)],
      }),
      code: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      newPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(8), Validators.maxLength(50)],
      }),
    });
  }

  /** Valida el formulario y envía a la API la nueva contraseña. */
  onSubmit() {
    if (this.formResetPassword.invalid) {
      this.formResetPassword.markAllAsTouched();
      this._toast.error('No se pudo restablecer la contraseña', 'Revisa los datos e intenta nuevamente.');
      return;
    }

    const payload: IResetPasswordUser = this.formResetPassword.getRawValue();

    this._authService.resetPasswordUser(payload).subscribe({
      next: (response) => {
        if (response.success) {
          this._toast.success('Contraseña restablecida', response.message);3.
          this._localStorage.removeItem(EnumKeys.RECOVERY_PASSWORD_USERNAME);
          this._router.navigate([URL_ROUTES.LOGIN]);
        } else {
          this._toast.error('No se pudo restablecer la contraseña', response.message);
        }
      },
      error: () => {
        this._toast.error('No se pudo restablecer la contraseña', 'Error al restablecer la contraseña.');
      },
    });
  }
}
