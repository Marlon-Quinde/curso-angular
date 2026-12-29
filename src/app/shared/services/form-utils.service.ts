import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Servicio con utilidades para validar formularios y mostrar errores. */
@Injectable({ providedIn: 'root' })
export class FormUtils {

  /** Genera un mensaje legible para el primer error de un control. */
  getErrorMessage(control: AbstractControl, fieldName: string = 'Este campo'): string {
    let errorMessage = `${fieldName} `;

    const errors: ValidationErrors | null = control.errors;

    if (!errors) {
      return errorMessage;
    }

    const errorKey = Object.keys(errors)[0];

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
      case 'misMatch':
        errorMessage += 'debe ser igual al campo anterior';
        break;
      default:
        errorMessage += `tiene un error no controlado: ${errorKey}`;
    }

    return errorMessage;
  }

  /** Crea un validador que comprueba que dos campos tengan el mismo valor. */
  validateControlCompare(controlName: string) {
    return (control: AbstractControl): ValidationErrors | null => {
      // ? Valida que el controlador principal exista
      if (!control.parent) {
        return null; // aún no está inicializado
      }

      // ? Valida que el segundo controlador exista
      const otherControl = control.parent.get(controlName);
      if (!otherControl) {
        return null;
      }

      // ? Comparar campos
      if (control.value !== otherControl.value) {
        return {
          misMatch: true,
        }; // ❌ no coinciden
      }

      return null;
    };
  }
}
