import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Pago } from 'src/app/models/pago/pago';
import { PagoService } from 'src/app/services/pago/pago.service';

@Component({
  selector: 'app-estadisticas-pago',
  templateUrl: './estadisticas-pago.component.html',
  styleUrls: ['./estadisticas-pago.component.css']
})
export class EstadisticasPagoComponent implements OnInit {

  pagos:Array<Pago> = new Array<Pago>();

  constructor(private pagoService: PagoService, private router: Router) { }

  ngOnInit(): void {
    this.cargarPagos();
  }
  cargarPagos() {
    this.pagoService.getPagos().subscribe(
      result => {
        this.pagos = result;
        console.log(this.pagos);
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
