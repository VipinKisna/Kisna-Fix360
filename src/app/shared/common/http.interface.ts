import { Observable } from "rxjs";
import { HttpContext, HttpHeaders, HttpParams } from "@angular/common/http";
import { InjectionToken } from "@angular/core";

export const HTTP_SERVICE = new InjectionToken("http service");

export interface HttpInterface {

  get<T>(url: string, params?: HttpParams, headers?: HttpHeaders): Observable<T>;

  getFile<T>(url: string, params?: HttpParams, headers?: HttpHeaders): Observable<Blob>;

  post<T>(url: string, data: any, headers?: HttpHeaders): Observable<T>;

  delete<T>(url: string, id?: number): Observable<T>;
}
