import {Component, OnInit} from '@angular/core';
import {Rutina} from "../../../models/rutina/rutina";
import {AlumnoService} from "../../../services/alumno/alumno.service";

@Component({
  selector: 'app-alumno-rutinas',
  templateUrl: './alumno-rutinas.component.html',
  styleUrls: ['./alumno-rutinas.component.css']
})
export class AlumnoRutinasComponent implements OnInit {
  rutinas !: Array<Rutina>;
  rutinasAsignadas!: string;

  constructor(private alumnoService: AlumnoService) {
  }

  ngOnInit(): void {
    this.getRutinasDelAlumno(sessionStorage.getItem("userid"));
  }

  getRutinasDelAlumno(idAlumno: any) {
    this.alumnoService.getRutinas(idAlumno).subscribe({
      next: result => {
        this.rutinasAsignadas = result.total;
        let rutina = new Rutina();
        this.rutinas = new Array<Rutina>();
        result.rutinas.forEach((e: any) => {
          Object.assign(rutina, e);
          this.rutinas.push(rutina);
          rutina = new Rutina();
        });
      }, error: err => {
        alert(err.msg);
      }
    });
  }
}
