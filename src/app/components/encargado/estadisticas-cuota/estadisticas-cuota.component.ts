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

  pagosPlanes: Array<Pago> = new Array<Pago>();
  fechaDesde!: string;
  fechaHasta!: string;
  fechaHoy!: string;
  nombreABuscar!:string;

  constructor(private router: Router, private pagoService: PagoService) { 
    const today = new Date();
    const year = today.getFullYear();
    const month = (today.getMonth() + 1).toString().padStart(2, '0');
    const day = today.getDate().toString().padStart(2, '0');
    this.fechaHoy = `${year}-${month}-${day}`;
  }
 

  ngOnInit(): void {
    this.cargarPagos();
  }
  cargarPagos() {
    this.pagoService.getPagosFiltro("plan").subscribe(
      result => {
        this.pagosPlanes = result;
      },
      error => {
        console.log(error);
      }
    );
  }
  limpiarFiltros() {
    this.fechaDesde = "";
    this.fechaHasta = "";
    this.nombreABuscar = "";
    this.cargarPagos();
  }
  filtrar() {
    this.pagoService.getCuotasFiltro(this.fechaDesde, this.fechaHasta).subscribe(
      (result:any) => {
        this.pagosPlanes = result;
      },
      error => {
        console.log(error);
      }
    );
  }
}
