import { Component } from '@angular/core';
import { Toast } from 'primeng/toast';

/** Componente global que renderiza las notificaciones toast. */
@Component({
  selector: 'toast-bootcamp',
  standalone: true,
  imports: [Toast],
  templateUrl: './toast-bootcamp.html',
  styleUrl: './toast-bootcamp.css',
})
export class ToastBootcamp {}
