import {Component, OnInit} from '@angular/core';
import {AlumnoService} from "../../../services/alumno/alumno.service";
import {Alumno} from "../../../models/alumno/alumno";
import {Rutina} from "../../../models/rutina/rutina";

@Component({
  selector: 'app-alumno-asistencias',
  templateUrl: './alumno-asistencias.component.html',
  styleUrls: ['./alumno-asistencias.component.css']
})
export class AlumnoAsistenciasComponent implements OnInit {
  id!: any;
  alumno !: Alumno;
  rutina!: Rutina;
  rutinas !: Array<Rutina>;
  rutinasAsignadas!: string;
  rutinasAsistidas!: string;
  mostrarFiltrosFlag: boolean = false;



  constructor(private alumnoService: AlumnoService) {

  }

  ngOnInit(): void {
    this.id = sessionStorage.getItem("userid");
    this.getAsistenciasDelAlumno(this.id);
  }

  getAsistenciasDelAlumno(idAlumno: any) {
    this.alumnoService.getAsistencias(idAlumno).subscribe({
      next: result => {
        this.rutinasAsignadas = result.rutinasAsignadas;
        this.rutinasAsistidas = result.rutinasAsistidas;
        this.rutina = new Rutina();
        this.rutinas = new Array<Rutina>();
        result.rutinas.forEach((e: any) => {
          Object.assign(this.rutina, e);
          this.rutinas.push(this.rutina);
          this.rutina = new Rutina();
        });
      }, error: err => {
        alert(err.msg);
      }
    });
  }

  mostrarFiltros() {
    this.mostrarFiltrosFlag = !this.mostrarFiltrosFlag;
  }

}
