import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Pago } from 'src/app/models/pago/pago';
import { PagoService } from 'src/app/services/pago/pago.service';

@Component({
  selector: 'app-estadisticas-cuota',
  templateUrl: './estadisticas-cuota.component.html',
  styleUrls: ['./estadisticas-cuota.component.css']
})
export class EstadisticasCuotaComponent implements OnInit {

  pagosPlanes:Array<Pago> = new Array<Pago>();
  constructor(private router: Router, private pagoService: PagoService) { }

  ngOnInit(): void {
    this.cargarPagos();
  }
  cargarPagos() {
    this.pagoService.getPagosFiltro("plan").subscribe(
      result => {
        this.pagosPlanes = result;
        console.log(this.pagosPlanes);
      },
      error => {
        console.log(error);
      }
    );
  }
  irPagos(){
    this.router.navigate(["estadisticas-pago"]);
  }
  irIngresos(){
    this.router.navigate(["estadisticas-ingreso"]);
  }
  irAsistencias(){
    this.router.navigate(["estadisticas-asistencia"]);
  }
  irCuotas(){
    this.router.navigate(["estadisticas-cuota"]);
  }
  irInsumos(){
    this.router.navigate(["estadisticas-insumo"]);
  }
}
