import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { strict } from 'assert';
import { Alumno, mapAlumnoToDTO } from 'src/app/models/alumno/alumno';
import { Plan } from 'src/app/models/plan/plan';
import { Usuario } from 'src/app/models/usuario/usuario';
import { AlumnoService } from 'src/app/services/alumno/alumno.service';
import { PlanService } from 'src/app/services/plan/plan.service';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-registro-alumnos-form',
  templateUrl: './registro-alumnos-form.component.html',
  styleUrls: ['./registro-alumnos-form.component.css']
})
export class RegistroAlumnosFormComponent implements OnInit {

  alumno: Alumno = new Alumno;
  action: String = "new";
  planes: Array<Plan> = new Array<Plan>();
  enviarCred:boolean=false;
  constructor(private alumnoService: AlumnoService, private router: Router,
    private activatedRoute: ActivatedRoute, private planService: PlanService,
    private usuarioServicio: UserService) {
  }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      this.cargarPlanes();
      if (params['id'] == 0) {
        this.action = "new";
      } else {
        this.action = "update";
        this.cargarAlumno(params['id']);
      }
    });
  }

  public guardarAlumno() {
    this.usuarioServicio.createUserAlumno(mapAlumnoToDTO(this.alumno)).subscribe(
      (result: any) => {
        console.log(result);
        if(this.enviarCred)
          this.alumnoService.enviarCredenciales(result.userId).subscribe(
            result=>{
              alert("Credenciales enviadas");
            },
            error => {
              console.log(error);
            }
          );
        this.router.navigate(["registroAlumnos"]);
      },
      error => {
        console.log(error);
      }
    );
  }

  cargarAlumno(id: string) {
    this.alumnoService.getAlumno(id).subscribe(
      result => {
        console.log(result)
        this.alumno = result;
        this.alumno.plan != null ? this.alumno.plan = this.planes.find(item => item._id === this.alumno.plan._id)! : null;
      },
      error => {
        console.log(error);
      }
    );
  }

  volverLista() {
    this.router.navigate(["registroAlumnos"]);
  }

  modificarAlumno() {
    console.log(this.alumno);
    this.alumnoService.modificarAlumno(this.alumno).subscribe(
      result => {
        console.log(result);
        alert("Alumno modificado");
        this.router.navigate(["registroAlumnos"]);
      },
      error => {
        console.log(error);
      }
    );
  }

  cargarPlanes() {
    this.planService.getPlanes().subscribe(
      result => {
        this.planes = result;
      },
      error => {
        console.log(error);
      }
    );
  }

}
