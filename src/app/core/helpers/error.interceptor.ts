import { Inject, Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Auth_SERVICE, AuthenticationInterface } from 'src/app/account/auth/services/auth.interface';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    constructor(@Inject(Auth_SERVICE) private authenticationService: AuthenticationInterface) { }
    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
      return next.handle(request).pipe(
        tap((event: HttpEvent<any>) => {

          // Handle successful responses with custom status code
          if ((event as any).body?.status == 1000 || (event as any).body?.status == 300) {

            this.authenticationService.logout();
            location.reload();
          }
        }),
        catchError((err: HttpErrorResponse) => {
          if (err.error?.status === 1000) {
            this.authenticationService.logout();
            location.reload();
          }

          // Rethrow the error to ensure it propagates
          return throwError(() => new Error(err.error?.message || err.statusText));
        })
      );
    }
}
