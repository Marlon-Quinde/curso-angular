import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ToastBootcamp } from './shared/components/toast-bootcamp/toast-bootcamp';

@Component({
  imports: [RouterOutlet, ToastBootcamp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('curso-angular');
}
