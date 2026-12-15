import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'input-bootcamp',
  imports: [],
  standalone: true,
  templateUrl: './input-bootcamp.html',
  styleUrl: './input-bootcamp.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputBootcamp),
      multi: true,
    },
  ],
})
export class InputBootcamp implements ControlValueAccessor {
  @Input() placeholder: string = 'Ingrese su texto';
  @Input() type: string = 'text';
  @Input() id = '';
  @Input() autocomplete = 'off';

  value = '';
  disabled = false;

  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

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
