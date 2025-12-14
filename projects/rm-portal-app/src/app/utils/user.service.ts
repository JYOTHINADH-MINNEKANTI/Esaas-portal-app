import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { User } from '../DTO/user.model';
import { UrlUtilService } from './url-util.service';
import { AuthorizeDTO } from '../DTO/AuthorizeDTO';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient, private readonly urlUtilService: UrlUtilService,
    @Inject(PLATFORM_ID) private platformId: Object) { }

  getUserInfo(): Observable<User|any> {
    if(!isPlatformBrowser(this.platformId)){
      return of(null);
    }
    return this.http.get<User>(`${this.urlUtilService.getBaseAuthUrl()}/me`);
  }

  authorize(resourceName: string, context?: Map<string, unknown>): Observable<boolean> {
    if(!isPlatformBrowser(this.platformId)){
      return of(false);
    }
    const dto = {resourceName, context, appName: 'emeraldapp'} as AuthorizeDTO;
    console.log(`${this.urlUtilService.getBaseAuthUrl()}/authorize`);
    return this.http.put<boolean>(`${this.urlUtilService.getBaseAuthUrl()}/authorize`, dto)
    .pipe(
      map(response => {
        return true;
      }),
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          return of(false);
        }
        return of(false);
      })
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    return throwError(() => `Error Code: ${error.status}\nMessage: ${error.message}`);
  }
}
