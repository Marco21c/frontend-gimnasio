import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Pago } from 'src/app/models/pago/pago';
import { PagoService } from 'src/app/services/pago/pago.service';

@Component({
  selector: 'app-estadisticas-insumo',
  templateUrl: './estadisticas-insumo.component.html',
  styleUrls: ['./estadisticas-insumo.component.css']
})
export class EstadisticasInsumoComponent implements OnInit {

  pagosInsumos:Array<Pago> = new Array<Pago>();
  constructor(private router: Router, private pagoService: PagoService) { }

  ngOnInit(): void {
    this.cargarPagos();
  }
  cargarPagos() {
    this.pagoService.getPagosFiltro("insumo").subscribe(
      result => {
        this.pagosInsumos = result;
        console.log(this.pagosInsumos);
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
