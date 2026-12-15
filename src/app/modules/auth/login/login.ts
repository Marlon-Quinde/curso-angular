import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { ButtonBootcamp } from '../../../shared/components/button-bootcamp/button-bootcamp';
import { InputBootcamp } from '../../../shared/components/input-bootcamp/input-bootcamp';

@Component({
  selector: 'app-login',
  imports: [
    ButtonBootcamp,
    InputBootcamp,

    ReactiveFormsModule,
    RouterLink],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  public formLogin: FormGroup = this.createFormLogin();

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

  showError(controlName: 'email' | 'password'): boolean {
    const control = this.formLogin.controls[controlName];
    return control.invalid && (control.touched || control.dirty );
  }

  onSubmit() {

    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      return;
    }

    console.log(this.formLogin.getRawValue());
  }
}
