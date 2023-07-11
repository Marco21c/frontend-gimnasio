import {Component, OnInit} from '@angular/core';
import {Rutina} from "../../../models/rutina/rutina";
import {Ejercicio} from "../../../models/entrenador/ejercicio/ejercicio";
import {Router} from "@angular/router";

@Component({
  selector: 'app-entrenador-rutinas-form',
  templateUrl: './entrenador-rutinas-form.component.html',
  styleUrls: ['./entrenador-rutinas-form.component.css']
})
export class EntrenadorRutinasFormComponent implements OnInit {
  rutina!: Rutina;
  ejercicioNuevo!: Ejercicio;
  ejercicioSeleccionado!: Ejercicio;
  ejercicioSeleccionadoOriginal!: Ejercicio;
  ejercicios!: Array<Ejercicio>;

  constructor(private router: Router) {
    this.rutina = new Rutina();
    this.ejercicios = new Array<Ejercicio>();
    this.ejercicioNuevo = new Ejercicio();
    this.ejercicioSeleccionado = new Ejercicio();
    this.ejercicioSeleccionadoOriginal = new Ejercicio();
  }

  ngOnInit(): void {
  }

  agregarEjercicio(ejercicio: Ejercicio) {
    this.ejercicios.push(ejercicio);
    this.ejercicioNuevo = new Ejercicio();
  }

  eliminarEjercicio(ejercicio: Ejercicio) {
    const indiceDelEjercicio = this.ejercicios.indexOf(ejercicio);
    if (indiceDelEjercicio !== -1) {
      this.ejercicios.splice(indiceDelEjercicio, 1);
    }
  }

  asignarEjercicioSeleccionado(ejercicio: Ejercicio) {
    this.ejercicioSeleccionado = ejercicio;
    this.ejercicioSeleccionadoOriginal = ejercicio;
  }

  editarEjercicio(ejercicioSeleccionado: Ejercicio) {
    const indiceDelEjercicio = this.ejercicios.findIndex(ejercicio => ejercicio.nombre === ejercicioSeleccionado.nombre);
    if (indiceDelEjercicio !== -1) {
      this.ejercicios.splice(indiceDelEjercicio, 1, ejercicioSeleccionado);
    }
  }

  cancelarEdicion() {
    this.ejercicioSeleccionado = this.ejercicioSeleccionadoOriginal
  }
}
