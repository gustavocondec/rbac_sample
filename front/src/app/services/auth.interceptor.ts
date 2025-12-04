import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const token = this.auth.token;
    if (token) {
      const cloned = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(cloned).pipe(
        catchError(err => {
          if (err.status === 403) {
            window.alert('No tienes permisos suficientes para esta acción.');
          }
          return throwError(() => err);
        })
      );
    }
    return next.handle(req).pipe(
      catchError(err => {
        if (err.status === 403) {
          window.alert('No tienes permisos suficientes para esta acción.');
        }
        return throwError(() => err);
      })
    );
  }
}
