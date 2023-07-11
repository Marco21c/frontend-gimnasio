import { Component, OnInit } from '@angular/core';
import {EntrenadorService} from "../../../services/entrenador/entrenador/entrenador.service";
import {ToastrService} from "ngx-toastr";
import {Alumno} from "../../../models/alumno/alumno";

@Component({
  selector: 'app-entrenador-rutinas',
  templateUrl: './entrenador-rutinas.component.html',
  styleUrls: ['./entrenador-rutinas.component.css']
})
export class EntrenadorRutinasComponent implements OnInit {

  planes = ["Gold","Libre","3 dias"];
  alumnos!: Array<Alumno>;

  dni!: any;
  plan!: any;
  apellido!: any;
  nombre!: any;
  email!: any;


  constructor(
    private entrenadorService: EntrenadorService,
    private toastrService: ToastrService

  ) { }

  ngOnInit(): void {
  this.getRutinas(sessionStorage.getItem("userid"));
  this.getAlumnos();
  }

  getRutinas(idEntrenador: any) {
    this.entrenadorService.obtenerRutinasAsociadasAlEntrenador(idEntrenador).subscribe({
      next: result => {
      // console.log(result);
      },error: err =>{
        this.toastrService.error(err.error.msg, "Error al obtener las rutinas", {positionClass: 'toast-top-right'});
      }
    });
  }

  getAlumnos() {
    this.entrenadorService.getAlumnos(this.dni, this.plan, this.apellido, this.nombre, this.email).subscribe({
      next: result => {
        let alumno = new Alumno();
        this.alumnos = new Array<Alumno>();
        result.forEach((a: any) => {
          Object.assign(alumno, a);
          this.alumnos.push(alumno);
          alumno = new Alumno();
        });
      },error: err =>{
        this.toastrService.error(err.error.msg, "Error al obtener los alumnos", {positionClass: 'toast-top-right'});
      }
    });
  }
}
