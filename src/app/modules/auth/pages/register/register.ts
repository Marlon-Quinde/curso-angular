import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ButtonBootcamp } from '../../../../shared/components/button-bootcamp/button-bootcamp';
import { InputBootcamp } from '../../../../shared/components/input-bootcamp/input-bootcamp';
import { ToastBootcampService } from '../../../../shared/services/toast-bootcamp.service';
import { AuthService } from '../../services/auth.service';
import { FormUtils } from '@shared/services/form-utils.service';
import { ICreateUser } from '../../interfaces/ICreateUser.interface';
import { URL_ROUTES } from '@shared/const/url-routes';

/** Pantalla de registro para crear una nueva cuenta de usuario. */
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, InputBootcamp, ButtonBootcamp, RouterLink],
  templateUrl: './register.html',
})
export class Register {
  private readonly _toast = inject(ToastBootcampService);
  private readonly _router = inject(Router);
  private readonly _authService = inject(AuthService);
  private readonly _formUtils = inject(FormUtils);

  public formRegister: FormGroup = this.createFormRegister();

  /** Crea el formulario de registro con sus campos y validaciones. */
  createFormRegister(): FormGroup {
    return new FormGroup({
      name: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.maxLength(100)],
      }),
      username: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.maxLength(30)],
      }),
      email: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.email,
          Validators.maxLength(50)],
      }),
      password: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(50)],
      }),
      confirmPassword: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(50),
          this._formUtils.validateControlCompare('password')
        ],
      }),
    })
  }

  /** Valida el formulario y envía los datos para crear el usuario. */
  onSubmit() {
    if (this.formRegister.invalid) {
      this.formRegister.markAllAsTouched();
      this._toast.error('No se pudo registrar', 'Revisa los datos e intenta nuevamente.');
      return;
    }

    const { name, username, password, email } = this.formRegister.getRawValue();

    const payload: ICreateUser = {
      name,
      userName: username,
      password,
      email,
    }

    this._authService.createUser(payload).subscribe({
      next: (response) => {
        if (response.success) {
          this._toast.success('Ya puedes iniciar sesión con tu correo y clave.', response.message);
          this._router.navigate([URL_ROUTES.LOGIN]);
        } else {
          this._toast.error('No se pudo registrar', response.message);
        }
      },
      error: (error) => {
        this._toast.error('No se pudo registrar', error.message);
      }
    })
  }
}
