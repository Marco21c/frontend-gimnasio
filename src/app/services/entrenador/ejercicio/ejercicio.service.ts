import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EjercicioService {

  urlBase: string = 'https://backend-gimnasio-arnm.onrender.com/api';

  constructor(private _http: HttpClient) { }

  public getEjercicios(): Observable<any> {
    const httpOptions = {
      headers: new HttpHeaders({}),
      params: new HttpParams()
    }
    return this._http.get(this.urlBase + '/entrenador/ejercicios', httpOptions);
  }
}
