import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {Rutina} from "../../../models/rutina/rutina";

@Injectable({
  providedIn: 'root'
})
export class EntrenadorService {

  urlBase: string = 'http://localhost:3000/api';

  constructor(private _http: HttpClient) { }

  public obtenerEntrenadores(): Observable<any> {
    const httpOptions = {
      headers: new HttpHeaders({}),
      params: new HttpParams()
    }
    return this._http.get(this.urlBase + '/admin/entrenadores', httpOptions);
  }

  public obtenerRutinasAsociadasAlEntrenador(id: string): Observable<any> {
    return this._http.get('http://localhost:3000/api/entrenador/'+id+"/rutinas", {});
  }

  public getAlumnos(): Observable<any> {
    return this._http.get('http://localhost:3000/api/admin/alumnos', {});
  }

  public agregarRutina(idEntrenador: any, idAlumno: any, rutina: Rutina): Observable<any> {
    const body = JSON.stringify(rutina);
    return this._http.put('http://localhost:3000/api/entrenador/' + idEntrenador + "/alumnos/" + idAlumno + "/rutina", body, {});
  }



}
