export type ToastBootcampSeverity = 'info' | 'success' | 'warn' | 'error';

export interface ToastBootcampOptions {
  severity: ToastBootcampSeverity;
  summary: string;
  detail?: string;
  life?: number;
  sticky?: boolean;
}
