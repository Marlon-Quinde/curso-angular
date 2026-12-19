import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ButtonBootcamp } from '../../../../shared/components/button-bootcamp/button-bootcamp';
import { InputBootcamp } from '../../../../shared/components/input-bootcamp/input-bootcamp';
import { ToastBootcampService } from '../../../../shared/services/toast-bootcamp.service';
import { AuthUsersService } from '../../services/auth-users.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, InputBootcamp, ButtonBootcamp, RouterLink],
  templateUrl: './register.html',
})
export class Register {
  private readonly toast = inject(ToastBootcampService);
  private readonly router = inject(Router);
  private readonly authUsers = inject(AuthUsersService);

  form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, Validators.maxLength(100)],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8), Validators.maxLength(50)],
    }),
    confirmPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.error('No se pudo registrar', 'Revisa los datos e intenta nuevamente.');
      return;
    }

    const { name, email, password, confirmPassword } = this.form.getRawValue();

    if (password !== confirmPassword) {
      this.toast.error('Contraseñas distintas', 'La clave y la confirmación no coinciden.');
      return;
    }

    const created = this.authUsers.register({ name, email, password });
    if (!created) {
      this.toast.error('No se pudo registrar', 'Ese correo ya está registrado.');
      return;
    }

    this.toast.success('Cuenta creada', 'Ya puedes iniciar sesión con tu correo y clave.');
    void this.router.navigate(['/auth/login']);
  }
}
