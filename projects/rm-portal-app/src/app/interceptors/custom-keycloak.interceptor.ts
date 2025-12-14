import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpRequest,
  HttpInterceptor,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { KeycloakBearerInterceptor, KeycloakService } from 'keycloak-angular';

@Injectable()
export class CustomKeycloakInterceptor extends KeycloakBearerInterceptor {
  constructor(keycloak: KeycloakService) {
    super(keycloak);
  }

  public IS_MINIO_CALL = ':9000';

  override intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (req.url.includes(this.IS_MINIO_CALL)) {

      const clonedRequest = req.clone({
        headers: req.headers.delete('Authorization'),
      });

      return next.handle(clonedRequest);
    }

    return super.intercept(req, next);
  }
}
