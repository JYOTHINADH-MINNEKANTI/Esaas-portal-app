import { KeycloakService } from 'keycloak-angular';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../environments/environment';

export function initializeKeycloak(keycloak: KeycloakService, platformId: Object) {
  return () => {
        if(isPlatformBrowser(platformId)){
            return keycloak.init({
            config: {
                url: environment.idmUrl,
                realm: environment.idmRealm,
                clientId: environment.clientId,
            },
            enableBearerInterceptor: true,
            bearerPrefix: 'Bearer',
            bearerExcludedUrls: [],
            initOptions: {
                onLoad: 'check-sso',
                silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
            },
            }).catch(err => {
                console.error('Keycloak init failed', err);
                return Promise.resolve();
              });
        } else {
            return Promise.resolve(true);
        }   
    };
}