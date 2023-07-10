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

  pagosInsumos: Array<Pago> = new Array<Pago>();
  fechaDesde!: string;
  fechaHasta!: string;
  fechaHoy!: string;
 
  constructor(private router: Router, private pagoService: PagoService) { }

  ngOnInit(): void {
    this.cargarPagos();
  }
  cargarPagos() {
    this.pagoService.getPagosFiltro("insumo").subscribe(
      result => {
        this.pagosInsumos = result;
      },
      error => {
        console.log(error);
      }
    );
  }
  limpiarFiltros() {
    this.fechaDesde = "";
    this.fechaHasta = "";
    this.cargarPagos();
  }
  filtrar() {
    this.pagoService.getCuotasFiltro(this.fechaDesde, this.fechaHasta).subscribe(
      (result:any) => {
        this.pagosInsumos = result;
      },
      error => {
        console.log(error);
      }
    );
  }
}
