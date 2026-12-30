import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ButtonBootcamp } from '../../../../shared/components/button-bootcamp/button-bootcamp';
import { InputBootcamp } from '../../../../shared/components/input-bootcamp/input-bootcamp';
import { ToastBootcampService } from '../../../../shared/services/toast-bootcamp.service';
import { URL_ROUTES } from '@shared/const/url-routes';
import { AuthService } from '../../services/auth.service';
import { ISendResetPasswordUser } from '../../interfaces/ISendResetPasswordUser.interface';
import { LocalStorageService } from '@shared/services/local-storage.service';
import { EnumKeys } from '@shared/enums/keys';

/** Pantalla para solicitar la recuperación de la contraseña. */
@Component({
  selector: 'app-recovery-password',
  standalone: true,
  imports: [ReactiveFormsModule, InputBootcamp, ButtonBootcamp, RouterLink],
  styleUrl: './recovery-password.css',
  templateUrl: './recovery-password.html',
})
export class RecoveryPassword {
  private readonly _toast = inject(ToastBootcampService);
  private readonly _router = inject(Router);
  private readonly _authService = inject(AuthService);
  private readonly _localStorage = inject(LocalStorageService);
  formRecoveryPassword = this.createFormRecoveryPassword();

  createFormRecoveryPassword() {
    return new FormGroup({
      username: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(100)],
      }),
    });
  }

  /** Valida el correo, confirma la solicitud y regresa al login. */
  onSubmit() {
    if (this.formRecoveryPassword.invalid) {
      this.formRecoveryPassword.markAllAsTouched();
      this._toast.error(
        'No se pudo enviar el enlace',
        'Revisa el correo e intenta nuevamente.',
      );
      return;
    }

    const { username } = this.formRecoveryPassword.getRawValue();

    const payload: ISendResetPasswordUser = {
      userName: username,
    };

    this._authService.sendResetPasswordUser(payload).subscribe({
      next: (response) => {
        if (response.success) {
          this._toast.success('Enlace enviado', response.message);
          this._localStorage.setItem(EnumKeys.RECOVERY_PASSWORD_USERNAME, username);
          this._router.navigate([URL_ROUTES.RESET_PASSWORD], {
            queryParams: { userName: username },
          });
        } else {
          this._toast.error('No se pudo enviar el enlace', response.message);
        }
      },
      error: () => {
        this._toast.error('No se pudo enviar el enlace', 'Error al enviar el enlace.');
      },
    });
  }
}
