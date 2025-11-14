import { Observable } from "rxjs";
import { Injectable } from "@angular/core";
import { HttpInterface } from "./http.interface";
import { environment } from "src/environments/environment";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { retry } from 'rxjs/operators';

@Injectable()
export class HttpService implements HttpInterface {

  constructor(private _http: HttpClient) {
  }

  post<T>(url: string, data: any): Observable<T> {
    if (!url) {
      throw "url is empty";
    }

    url = environment.apiBaseUrl.concat(url);
    return this._http.post<T>(url, data, { withCredentials: true }).pipe(retry(2));
  }

  get<T>(url: string, params?: HttpParams, headers?: HttpHeaders): Observable<T> {
    if (!url) {
      throw "url is empty";
    }
    url = environment.apiBaseUrl.concat(url);
    return this._http.get<T>(url, { params: params, headers: headers, withCredentials: true }).pipe(retry(2));
  }

  getFile(url: string, params?: HttpParams, headers?: HttpHeaders): Observable<Blob> {
    if (!url) {
      throw "url is empty";
    }

    url = environment.apiBaseUrl.concat(url);
    return this._http.get(url, { params: params, headers: headers, withCredentials: true, responseType: 'blob' }).pipe(retry(2));
  }

  delete<T>(url: string, id?: number): Observable<T> {
    if (!url) {
      throw "url is empty";
    }
    if (!id) {
      throw "id is null";
    }

    url = environment.apiBaseUrl.concat(url);
    url = url.concat(`?id=${id}`);
    return this._http.post<T>(url, { withCredentials: true });
  }

}
