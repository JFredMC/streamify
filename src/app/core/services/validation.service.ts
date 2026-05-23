import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors, Validators } from '@angular/forms';

@Injectable({ providedIn: 'root' })
export class ValidationService {

  /**
   * Obtiene el mensaje de error correspondiente para un control
   */
  getErrorMessage(control: AbstractControl | null, fieldName: string = 'Este campo'): string {
    if (!control || control.valid || !control.errors) return '';

    const errors = control.errors;

    if (errors['required']) {
      return `${fieldName} es requerido`;
    }

    if (errors['email']) {
      return 'Ingresa un correo electrónico válido';
    }

    if (errors['minlength']) {
      const requiredLength = errors['minlength'].requiredLength;
      return `${fieldName} debe tener al menos ${requiredLength} caracteres`;
    }

    if (errors['maxlength']) {
      const requiredLength = errors['maxlength'].requiredLength;
      return `${fieldName} no puede tener más de ${requiredLength} caracteres`;
    }

    if (errors['pattern']) {
      return this.getPatternErrorMessage(fieldName);
    }

    if (errors['passwordMismatch']) {
      return 'Las contraseñas no coinciden';
    }

    if (errors['serverError']) {
      return errors['serverError'];
    }

    // Error genérico
    return `${fieldName} no es válido`;
  }

  private getPatternErrorMessage(fieldName: string): string {
    switch (fieldName.toLowerCase()) {
      case 'contraseña':
      case 'password':
        return 'La contraseña debe contener mayúscula, minúscula y número';
      default:
        return `${fieldName} tiene un formato inválido`;
    }
  }

  /**
   * Verifica si un campo debe mostrar error
   */
  shouldShowError(control: AbstractControl | null): boolean {
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /**
   * Marcadores comunes de validación
   */
  get required() {
    return Validators.required;
  }

  get email() {
    return Validators.email;
  }

  minLength(length: number) {
    return Validators.minLength(length);
  }

  maxLength(length: number) {
    return Validators.maxLength(length);
  }

  pattern(pattern: string | RegExp) {
    return Validators.pattern(pattern);
  }

  /**
   * Validador personalizado: Confirmar contraseña
   */
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (!password || !confirmPassword) return null;

    return password.value === confirmPassword.value ? null : { passwordMismatch: true };
  }
}