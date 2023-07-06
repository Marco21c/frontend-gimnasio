import { Component, OnInit } from '@angular/core';
import { Ejercicios } from 'src/app/models/entrenador/ejercicios/ejercicio';

import { Entrenador } from 'src/app/models/entrenador/entrenador/entrenador';
import { Rutina } from 'src/app/models/entrenador/rutina/rutina';
import { EjercicioService } from 'src/app/services/entrenador/ejercicio.service';
import { RutinaService } from 'src/app/services/entrenador/rutina.service';

@Component({
  selector: 'app-generar-rutina',
  templateUrl: './generar-rutina.component.html',
  styleUrls: ['./generar-rutina.component.css']
})
export class GenerarRutinaComponent implements OnInit {

  rutina: Rutina;
  ejerciciosList: Array<Ejercicios>

  entrenadoresList: Array<Entrenador>;

  constructor(private rutinaService: RutinaService, private ejercicioService: EjercicioService) {
    this.rutina = new Rutina();
    this.entrenadoresList = new Array<Entrenador>();
    this.ejerciciosList = new Array<Ejercicios>();

  }

  ngOnInit(): void {
    this.obtenerEntrenadores();
    this.obtenerEjercicios();
  }

  obtenerEntrenadores() {
    this.rutinaService.getEntrenadores().subscribe(
      res => {
        console.log(res);
        res.forEach((item: any) => {
          if (this.entrenadoresList.includes(item) == false) {
            this.entrenadoresList.push(item);
          }
        });
      },
      err => {
        console.log(err);
      }
    )
  }

  obtenerEjercicios() {
    this.ejercicioService.getEjercicios().subscribe(
      res => {
        console.log(res)
        this.ejerciciosList = res;
      },
      err => {
        console.log(err);
      }
    )
  }

}
