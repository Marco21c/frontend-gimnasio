import { Component, OnInit } from '@angular/core';
import {Rutina} from "../../../models/rutina/rutina";

@Component({
  selector: 'app-entrenador-rutinas-form',
  templateUrl: './entrenador-rutinas-form.component.html',
  styleUrls: ['./entrenador-rutinas-form.component.css']
})
export class EntrenadorRutinasFormComponent implements OnInit {
  rutina!:Rutina;
  constructor() {
    this.rutina = new Rutina();
  }

  ngOnInit(): void {
  }

}
