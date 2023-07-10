import { Directive } from '@angular/core';
import {AbstractControl, NG_VALIDATORS} from "@angular/forms";

function validarFechaNacimiento(control: AbstractControl): { [key: string]: any } | null {
  const fechaNacimiento = control.value;
  const fechaActual = new Date();

  if (fechaNacimiento > fechaActual) {
    return { fechaInvalida: true };
  }

  return null;
}
@Directive({
  selector: '[fecha-nacimiento]',
  providers: [{
    provide: NG_VALIDATORS, multi: true, useValue: validarFechaNacimiento
  }]
})
export class ValidacionFechaNacimientoDirective {

  constructor() { }

}
