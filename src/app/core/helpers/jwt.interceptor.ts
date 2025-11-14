import { Inject, Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable, catchError, tap } from 'rxjs';
import { Auth_SERVICE, AuthenticationInterface } from 'src/app/account/auth/services/auth.interface';
@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  constructor(@Inject(Auth_SERVICE) private authenticationService: AuthenticationInterface) { }
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    // Add Authorization header if current user exists
    const currentUser = this.authenticationService.getCurrentuser();
    if (currentUser && currentUser.AccessToken) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${currentUser.AccessToken}`
        }
      });
    }
    return next.handle(request).pipe(
      tap(
        event => {
          // Handle response here if needed
        },
        error => {
          // Log error details
          console.error('HTTP error occurred:', {
            message: error.message,
            url: request.url,
            status: error.status,
            statusText: error.statusText,
            error: error.error
          });
        }
      ),
      catchError(error => {
        // Handle and rethrow error if needed
        console.error('HTTP error occurred:', {
          message: error.message,
          url: request.url,
          status: error.status,
          statusText: error.statusText,
          error: error.error
        });
        // You can return a different observable if you need to modify the error response
        throw error;
      })
    );
  }
}