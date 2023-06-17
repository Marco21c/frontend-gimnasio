import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlanService {

  hostBase: string;
  constructor(private _http: HttpClient) {
    this.hostBase = "https://run.mocky.io/v3/95e6407d-f54b-4fb8-96f8-8255f194b01c";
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
