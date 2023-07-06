import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Insumo } from 'src/app/models/insumo/insumo';
import { InsumosService } from 'src/app/services/insumo/insumos.service';

@Component({
  selector: 'app-insumos-form',
  templateUrl: './insumos-form.component.html',
  styleUrls: ['./insumos-form.component.css']
})
export class InsumosFormComponent implements OnInit {

  insumo:Insumo = new Insumo();
  action: String = "new";
  constructor(private router: Router, private activatedRoute: ActivatedRoute,
              private insumoService:InsumosService) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      if (params['id'] == 0) {
        this.action = "new";
      } else {
        this.action = "update";
        this.cargarInsumo(params['id']);
      }
    });
  }
  cargarInsumo(id: string){

  }
  guardarInsumo(){
    this.insumoService.guardarInsumo(this.insumo).subscribe(
      result=>{
        alert("Insumo guardado con exito")
        this.router.navigate(["insumos"]);
      },
      error=>{
        console.log(error);
      }
    );
  }
  modificarInsumo(){

  }
  volverLista(){
    this.router.navigate(["insumos"]);
  }
}
