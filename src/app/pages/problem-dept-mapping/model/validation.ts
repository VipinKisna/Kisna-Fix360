import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function nonNegativeNumberValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    // Only allow numbers (including decimals) and disallow negative sign or non-numeric characters
    const regex = /^[0-9]*(\.[0-9]+)?$/;

    if (control.value && !regex.test(control.value)) {
      return { 'invalidNumber': { value: control.value } };
    }

    return null;
  };
}
