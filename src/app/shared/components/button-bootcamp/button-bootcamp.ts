import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';

/** Botón reutilizable con variantes de estilo. */
@Component({
  selector: 'button-bootcamp',
  standalone: true,
  imports: [NgClass],
  templateUrl: './button-bootcamp.html',
  styleUrl: './button-bootcamp.css',
})
export class ButtonBootcamp {
  @Input() label: string = 'Button';
  @Input() variant: ButtonVariant = 'primary';
  @Input() disabled = false;
  @Output() onClick: EventEmitter<void> = new EventEmitter<void>();

  /** Emite el evento de clic cuando el botón está habilitado. */
  handleClick() {
    if (this.disabled) {
      return;
    }

    this.onClick.emit();
  }
}
