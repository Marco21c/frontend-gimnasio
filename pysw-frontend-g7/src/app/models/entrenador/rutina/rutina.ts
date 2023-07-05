import { Entrenador } from "../entrenador/entrenador";

export class Rutina {

   nombre!:string;
   descripcion!:string;
   nivelDificultad!:string;
   objetivo!:string;
   tipoEntrenamiento!:string;
   fechaCreacion!:Date;
   ejercicios!:string;
   entrenador!:Entrenador;
   asistencia!:string;
}
