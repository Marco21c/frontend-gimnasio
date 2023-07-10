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
  fechaDesde!:string;
  fechaHasta!:string;
  fechaHoy!:string;

  constructor(private pagoService: PagoService, private router: Router) {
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
  limpiarFiltros(){
    this.fechaDesde = "";
    this.fechaHasta = "";
    this.cargarPagos();
  }
  filtrarPorFecha(){
    this.pagoService.getPagosFecha(this.fechaDesde,this.fechaHasta).subscribe(
      result => {
        this.pagos = result;
        console.log(result);
      },
      error => {
        console.log(error);
      }
    );
  }
  calcularTotalRecaudado(){
    return this.pagos.reduce((acumulador, pago) => acumulador + pago.total, 0);
  }
  calcularDistribucion(){
    const conteoPorTipoPago: { [key: string]: number } = this.pagos.reduce((acumulador, pago) => {
      if (acumulador[pago.medioPago]) {
        acumulador[pago.medioPago]++;
      } else {
        acumulador[pago.medioPago] = 1;
      }
      return acumulador;
    }, {} as { [key: string]: number });
    const arrayResultado = Object.entries(conteoPorTipoPago).map(([tipo, cantidad]) => ({ tipo, cantidad }));
    return arrayResultado;
  }
  calcularPromedio(){
    const montoTotal = this.pagos.reduce((acumulador, pago) => acumulador + pago.total, 0);
    const montoPromedio = montoTotal / this.pagos.length;
    return montoPromedio;
  }
}
