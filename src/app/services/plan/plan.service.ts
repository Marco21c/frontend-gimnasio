import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlanService {

  hostBase: string;
  constructor(private _http: HttpClient) {
    this.hostBase = "http://localhost:3000/api/admin/planes";
  }

  public getPlanes(): Observable<any> {

    const httpOptions = {
      headers: new HttpHeaders({
      })
    };
    const body = new HttpParams()

    return this._http.get(this.hostBase);
  }

}
