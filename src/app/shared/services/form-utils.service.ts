import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Injectable({ providedIn: 'root' })
export class FormUtils {

  getErrorMessage(control: AbstractControl, fieldName: string = 'Este campo'): string {
    let errorMessage = `${fieldName} `;

    const errors: ValidationErrors | null = control.errors;

    if (!errors) {
      return errorMessage;
    }

    const errorKey = ['required', 'maxlength', 'minlength', 'email', 'pattern', 'custom'].find(
      (key) => key in errors,
    ) ?? Object.keys(errors)[0];

    switch (errorKey) {
      case 'required':
        errorMessage += 'es requerido';
        break;
      case 'maxlength':
        errorMessage += `no puede tener más de ${errors['maxlength'].requiredLength} caracteres`;
        break;
      case 'email':
        errorMessage += 'debe ser un email válido';
        break;
      case 'minlength':
        errorMessage += `debe tener al menos ${errors['minlength'].requiredLength} caracteres`;
        break;
      case 'pattern':
        errorMessage += 'debe cumplir con el patrón requerido';
        break;
      case 'custom':
        errorMessage += errors['custom'].message;
        break;
      default:
        errorMessage += 'tiene un error';
    }

    return errorMessage;
  }
}
