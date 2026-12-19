import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ButtonBootcamp } from '@shared/components/button-bootcamp/button-bootcamp';
import { InputBootcamp } from '@shared/components/input-bootcamp/input-bootcamp';
import { ToastBootcampService } from '@shared/services/toast-bootcamp.service';
import { AuthUsersService } from '../../services/auth-users.service';
import { ILoginUser } from '../../interfaces/ILoginUser.interface';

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
  private readonly _authService = inject(AuthUsersService);
  private readonly toast = inject(ToastBootcampService);

  private createFormLogin(): FormGroup {
    return new FormGroup({
      email: new FormControl('', {
        validators: [Validators.required, Validators.email, Validators.maxLength(100)],
      }),
      password: new FormControl('', {
        validators: [Validators.required, Validators.minLength(8), Validators.maxLength(50)],
      }),
    });
  }

  onSubmit() {
    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      this.toast.error(
        'No se pudo iniciar sesión',
        'Revisa el correo y la contraseña e intenta nuevamente.',
      );
      return;
    }

    const { email, password } = this.formLogin.getRawValue();

    const payload: ILoginUser = {
      password,
      userName: email,
    }
    this._authService.login(payload).subscribe({
      next: (response) => {
        if(response.success && response.data.token){
          this.toast.success('Sesión iniciada', response.message);
          this.router.navigate(['/home']);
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
