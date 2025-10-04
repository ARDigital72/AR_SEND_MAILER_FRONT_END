import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpResponse,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';

@Injectable()
export class StatusInterceptor implements HttpInterceptor {
  constructor(private router: Router) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // skip for auth time
    console.log(req.url)
    if (req.url.includes('/login') || req.url.includes('/public/')) {
      return next.handle(req);
    }
    return next.handle(req).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          const statusCode = event.status;
          this.afterApiResponse(event.body, statusCode);
        }
      }),
      catchError((error: HttpErrorResponse) => {
        this.afterApiError(error);
        return throwError(() => error);
      })
    );
  }

  afterApiResponse(response: any, statusCode: number) {
    if (statusCode != 200) {
      localStorage.setItem('response', JSON.stringify(response));
      this.router.navigate(['/error']);
    }
  }

  afterApiError(error: HttpErrorResponse) {
    localStorage.setItem('response', JSON.stringify(error.error));
    this.router.navigate(['/error']);
  }
}
