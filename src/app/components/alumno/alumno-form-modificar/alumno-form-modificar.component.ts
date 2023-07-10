import {Component, OnInit} from '@angular/core';
import {Alumno} from "../../../models/alumno/alumno";
import {AlumnoService} from "../../../services/alumno/alumno.service";
import {Router} from "@angular/router";
import {FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-alumno-form-modificar',
  templateUrl: './alumno-form-modificar.component.html',
  styleUrls: ['./alumno-form-modificar.component.css']
})
export class AlumnoFormModificarComponent implements OnInit {
  alumno!: Alumno;
  errorMessage!:string;
  alumnoForm: FormGroup;

  constructor(private alumnoService: AlumnoService,
              private router: Router,
              private formBuilder:FormBuilder) {
    this.alumno = new Alumno();
    this.alumnoForm = this.formBuilder.group({
          nombre  : new FormControl('', [Validators.required, Validators.minLength(3)]),
          apellido: new FormControl('', [Validators.required, Validators.minLength(3)]),
          dni: new FormControl('', [Validators.required, Validators.minLength(7)]),
      });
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
        this.router.navigate(['alumno-perfil']);
      },
      error: error => {
        console.log(error.error.msg);
        this.errorMessage = error.error.msg;
      }
    });
  }

  getFormattedDate(date: string) {
    if (date) {
      return new Date(date).toISOString().substring(0, 10);
    }
    return '';
  }
}
