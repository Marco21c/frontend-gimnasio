import {Component, OnInit} from '@angular/core';
import {Alumno} from "../../../models/alumno/alumno";
import {AlumnoService} from "../../../services/alumno/alumno.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-alumno-form-modificar',
  templateUrl: './alumno-form-modificar.component.html',
  styleUrls: ['./alumno-form-modificar.component.css']
})
export class AlumnoFormModificarComponent implements OnInit {
  alumno!: Alumno;

  constructor(private alumnoService: AlumnoService, private router: Router) {
    this.alumno = new Alumno();
  }

  ngOnInit(): void {
    this.getAlumno(sessionStorage.getItem("userid"));
  }

  getAlumno(idAlumno: any) {
    this.alumnoService.getAlumno(idAlumno).subscribe({
      next: result => {
        this.alumno = new Alumno();
        Object.assign(this.alumno, result);
      }, error: err => {
        alert(err.msg);
      }
    });
  }

  actualizarDatosAlumno() {
    this.alumnoService.modificarAlumno(this.alumno).subscribe({
      next: result => {
        console.log(result);
      }, error: err => {
        alert(err.msg);
      }
    });

    this.router.navigate(['alumno-perfil']);
  }

  getFormattedDate(date: string) {
    if (date) {
      const formattedDate = new Date(date).toISOString().substring(0, 10);
      return formattedDate;
    }
    return '';
  }
}
