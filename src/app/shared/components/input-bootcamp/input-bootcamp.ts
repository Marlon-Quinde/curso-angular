import { ChangeDetectorRef, Component, DestroyRef, inject, Input, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, ControlValueAccessor, NgControl } from '@angular/forms';

import { FormUtils } from '../../services/form-utils.service';

/** Campo de texto reutilizable, compatible con formularios reactivos. */
@Component({
  selector: 'input-bootcamp',
  imports: [],
  standalone: true,
  templateUrl: './input-bootcamp.html',
  styleUrl: './input-bootcamp.css',
})
export class InputBootcamp implements ControlValueAccessor, OnInit {
  @Input() placeholder: string = 'Ingrese su texto';
  @Input() type: string = 'text';
  @Input() id = '';
  @Input() autocomplete = 'off';
  @Input() fieldName = 'Este campo';

  value = '';
  disabled = false;

  private readonly formUtils = inject(FormUtils);
  private readonly ngControl = inject(NgControl, { optional: true, self: true });
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);

  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  /** Conecta este campo con el control de formulario que lo utiliza. */
  constructor() {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  /** Actualiza la vista cada vez que cambia el estado del control. */
  ngOnInit(): void {
    this.control?.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.changeDetector.markForCheck();
    });
  }

  /** Devuelve el control de formulario asociado a este campo. */
  get control(): AbstractControl | null {
    return this.ngControl?.control ?? null;
  }

  /** Indica si debe mostrarse un error de validación. */
  get showError(): boolean {
    const control = this.control;
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  /** Obtiene el mensaje de error correspondiente a este campo. */
  getErrorMessage(): string {
    if (!this.control) {
      return '';
    }

    return this.formUtils.getErrorMessage(this.control, this.fieldName);
  }

  /** Asigna al campo el valor recibido desde el formulario. */
  writeValue(value: string | null): void {
    this.value = value ?? '';
  }

  /** Registra la función que notifica los cambios de valor al formulario. */
  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  /** Registra la función que marca el campo como tocado. */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /** Habilita o deshabilita el campo según el estado del formulario. */
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  /** Guarda lo escrito y notifica el nuevo valor al formulario. */
  onInput(event: Event): void {
    const nextValue = (event.target as HTMLInputElement).value;
    this.value = nextValue;
    this.onChange(nextValue);
  }

  /** Marca el campo como tocado cuando pierde el foco. */
  onBlur(): void {
    this.onTouched();
  }
}
