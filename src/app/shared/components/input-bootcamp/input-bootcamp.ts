import { Component, inject, Input } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NgControl } from '@angular/forms';

import { FormUtils } from '../../services/form-utils.service';

@Component({
  selector: 'input-bootcamp',
  imports: [],
  standalone: true,
  templateUrl: './input-bootcamp.html',
  styleUrl: './input-bootcamp.css',
})
export class InputBootcamp implements ControlValueAccessor {
  @Input() placeholder: string = 'Ingrese su texto';
  @Input() type: string = 'text';
  @Input() id = '';
  @Input() autocomplete = 'off';
  @Input() fieldName = 'Este campo';

  value = '';
  disabled = false;

  private readonly formUtils = inject(FormUtils);
  private readonly ngControl = inject(NgControl, { optional: true, self: true });

  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  constructor() {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  get control(): AbstractControl | null {
    return this.ngControl?.control ?? null;
  }

  get showError(): boolean {
    const control = this.control;
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  getErrorMessage(): string {
    if (!this.control) {
      return '';
    }

    return this.formUtils.getErrorMessage(this.control, this.fieldName);
  }

  writeValue(value: string | null): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(event: Event): void {
    const nextValue = (event.target as HTMLInputElement).value;
    this.value = nextValue;
    this.onChange(nextValue);
  }

  onBlur(): void {
    this.onTouched();
  }
}
