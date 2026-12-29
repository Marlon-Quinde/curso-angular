import { inject, Injectable } from '@angular/core';
import { MessageService, ToastMessageOptions } from 'primeng/api';

import { ToastBootcampOptions } from '../interfaces/toast-bootcamp.interface';

/** Servicio para mostrar notificaciones toast desde cualquier parte. */
@Injectable({ providedIn: 'root' })
export class ToastBootcampService {
  private readonly messageService = inject(MessageService);

  /** Muestra una notificación informativa. */
  info(summary: string, detail?: string): void {
    this.show({ severity: 'info', summary, detail });
  }

  /** Muestra una notificación de éxito. */
  success(summary: string, detail?: string): void {
    this.show({ severity: 'success', summary, detail });
  }

  /** Muestra una notificación de advertencia. */
  warn(summary: string, detail?: string): void {
    this.show({ severity: 'warn', summary, detail });
  }

  /** Muestra una notificación de error. */
  error(summary: string, detail?: string): void {
    this.show({ severity: 'error', summary, detail });
  }

  /** Muestra una notificación personalizada con las opciones indicadas. */
  show(options: ToastBootcampOptions): void {
    const message: ToastMessageOptions = {
      severity: options.severity,
      summary: options.summary,
      detail: options.detail,
      life: options.life ?? 4000,
      sticky: options.sticky ?? false,
      styleClass: `toast-bootcamp toast-bootcamp--${options.severity}`,
      contentStyleClass: 'toast-bootcamp__content',
    };

    this.messageService.add(message);
  }

  /** Cierra todas las notificaciones visibles. */
  clear(): void {
    this.messageService.clear();
  }
}
