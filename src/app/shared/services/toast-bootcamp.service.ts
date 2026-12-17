import { inject, Injectable } from '@angular/core';
import { MessageService, ToastMessageOptions } from 'primeng/api';

import { ToastBootcampOptions } from '../interfaces/toast-bootcamp.interface';

@Injectable({ providedIn: 'root' })
export class ToastBootcampService {
  private readonly messageService = inject(MessageService);

  info(summary: string, detail?: string): void {
    this.show({ severity: 'info', summary, detail });
  }

  success(summary: string, detail?: string): void {
    this.show({ severity: 'success', summary, detail });
  }

  warn(summary: string, detail?: string): void {
    this.show({ severity: 'warn', summary, detail });
  }

  error(summary: string, detail?: string): void {
    this.show({ severity: 'error', summary, detail });
  }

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

  clear(): void {
    this.messageService.clear();
  }
}
