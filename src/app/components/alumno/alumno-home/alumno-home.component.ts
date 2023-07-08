import {Component, OnInit} from '@angular/core';
import {AlumnoService} from "../../../services/alumno/alumno.service";
import {Alumno} from "../../../models/alumno/alumno";
import {Router} from "@angular/router";

@Component({
  selector: 'app-alumno-home', templateUrl: './alumno-home.component.html', styleUrls: ['./alumno-home.component.css']
})
export class AlumnoHomeComponent implements OnInit {
  id!: any;
  alumno !: Alumno;

  constructor(private alumnoService: AlumnoService,
              private router: Router
  ) {
    this.alumno = new Alumno();
  }

  ngOnInit(): void {
    this.id = sessionStorage.getItem("userid");
    this.getAlumno(this.id);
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

  editarDatosPersonales() {
    this.router.navigate(['alumno-perfil-editar']);
  }
}
