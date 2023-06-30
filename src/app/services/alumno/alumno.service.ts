import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlumnoService {

  urlBase: string;
  constructor(private _http: HttpClient) { 
    this.urlBase = "";
  }

  
  public getAlumnos(): Observable<any> {

    const httpOptions = {
      headers: new HttpHeaders({
      })
    };
    const body = new HttpParams()

    return this._http.get(this.urlBase);
  }
}
