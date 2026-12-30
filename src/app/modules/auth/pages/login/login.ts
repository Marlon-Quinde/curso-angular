import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ButtonBootcamp } from '@shared/components/button-bootcamp/button-bootcamp';
import { InputBootcamp } from '@shared/components/input-bootcamp/input-bootcamp';
import { ToastBootcampService } from '@shared/services/toast-bootcamp.service';
import { AuthService } from '../../services/auth.service';
import { ILoginUser } from '../../interfaces/ILoginUser.interface';
import { LocalStorageService } from '@shared/services/local-storage.service';
import { EnumKeys } from '@shared/enums/keys';
import { URL_ROUTES } from '@shared/const/url-routes';

/** Pantalla de inicio de sesión para acceder a la aplicación. */
@Component({
  selector: 'app-login',
  imports: [ButtonBootcamp, InputBootcamp, ReactiveFormsModule, RouterLink],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  public formLogin: FormGroup = this.createFormLogin();
  public router = inject(Router);
  private readonly _authService = inject(AuthService);
  private readonly toast = inject(ToastBootcampService);
  private readonly _localStorage = inject(LocalStorageService);

  /** Crea el formulario de login con sus campos y validaciones. */
  private createFormLogin(): FormGroup {
    return new FormGroup({
      username: new FormControl('', {
        validators: [Validators.required, Validators.maxLength(100)],
      }),
      password: new FormControl('', {
        validators: [Validators.required, Validators.minLength(8), Validators.maxLength(50)],
      }),
    });
  }

  /** Valida el formulario, inicia sesión y guarda el token recibido. */
  onSubmit() {
    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      this.toast.error(
        'No se pudo iniciar sesión',
        'Revisa el correo y la contraseña e intenta nuevamente.',
      );
      return;
    }

    const { username, password } = this.formLogin.getRawValue();

    const payload: ILoginUser = {
      password,
      userName: username,
    }
    this._authService.login(payload).subscribe({
      next: (response) => {
        if(response.success && response.data.token){
          this._localStorage.setItem(EnumKeys.TOKEN, response.data.token);
          this.toast.success('Sesión iniciada', response.message);
          this.router.navigate([URL_ROUTES.HOME]);
        } else {
          this.toast.error('Error', response.message);
        }
      },
      error: (error) => {
        this.toast.error('Error', error.message);
      }
    })
  }
}
