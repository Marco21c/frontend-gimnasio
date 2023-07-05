import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RutinaService {

  urlbase: string = "http://localhost:3000/api/admin/entrenadores";

  constructor(private _http: HttpClient) {

  }

  getEntrenadores():Observable<any>{
    const httpOptions = {
      headers: new HttpHeaders({}),
      params: new HttpParams()
    }
    return this._http.get("http://localhost:3000/api/admin/entrenadores", httpOptions);
  }

}
