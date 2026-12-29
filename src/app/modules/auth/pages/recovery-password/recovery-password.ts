import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ButtonBootcamp } from '../../../../shared/components/button-bootcamp/button-bootcamp';
import { InputBootcamp } from '../../../../shared/components/input-bootcamp/input-bootcamp';
import { ToastBootcampService } from '../../../../shared/services/toast-bootcamp.service';

/** Pantalla para solicitar la recuperación de la contraseña. */
@Component({
  selector: 'app-recovery-password',
  standalone: true,
  imports: [ReactiveFormsModule, InputBootcamp, ButtonBootcamp, RouterLink],
  styleUrl: './recovery-password.css',
  templateUrl: './recovery-password.html',
})
export class RecoveryPassword {
  private readonly toast = inject(ToastBootcampService);
  private readonly router = inject(Router);

  form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, Validators.maxLength(100)],
    }),
  });

  /** Valida el correo, confirma la solicitud y regresa al login. */
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.error(
        'No se pudo enviar el enlace',
        'Revisa el correo e intenta nuevamente.',
      );
      return;
    }

    this.toast.success(
      'Enlace enviado',
      'Si el correo existe, recibirás instrucciones para restablecer tu contraseña.',
    );
    void this.router.navigate(['/auth/login']);
  }
}
