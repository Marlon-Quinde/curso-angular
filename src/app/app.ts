import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ToastBootcamp } from './shared/components/toast-bootcamp/toast-bootcamp';

/** Componente raíz de la aplicación. Monta el toast global y las rutas. */
@Component({
  imports: [RouterOutlet, ToastBootcamp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('curso-angular');
}
