import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Pantalla de inicio que se muestra después de iniciar sesión. */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 class="text-3xl font-semibold text-slate-900">Home</h1>
      <p class="text-slate-600">Sesión iniciada. Bienvenido a Bootcamp ERP.</p>
      <a routerLink="/auth/login" class="text-sm font-medium text-sky-700 hover:underline">
        Volver al login
      </a>
    </section>
  `,
})
export class Home {}
