import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { KeycloakAuthGuard, KeycloakService } from 'keycloak-angular';
import { UrlUtilService } from '../utils/url-util.service';
import { isPlatformBrowser } from '@angular/common';
import { firstValueFrom, of } from 'rxjs';
import { UserService } from '../utils/user.service';
import { SecurityPolicyService } from '../utils/security-policy.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard extends KeycloakAuthGuard {
  constructor(
    protected override readonly router: Router,
    protected readonly keycloak: KeycloakService,
    private readonly urlUtilService: UrlUtilService,
    private readonly userService: UserService,
    private readonly securityPolicyService: SecurityPolicyService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    super(router, keycloak);
  }

  public async isAccessAllowed(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ) {

    // Force the user to log in if currently unauthenticated.
    if (isPlatformBrowser(this.platformId)) {
      if (!this.authenticated) {
        await this.keycloak.login({
          redirectUri: this.urlUtilService.getHomeUrl(),
        });
        return false;
      }
      const activePath = route.pathFromRoot
        .map(snapshot => snapshot.url
          .map(segment => segment.path).join('/'))
        .join('/');

      if (activePath === '/dashboard') {
        return true;
      }

      if (activePath === '/dashboard/collections' && !
        (await this.securityPolicyService.canShowAllCollectionsPage())) {
        this.router.navigate(['dashboard', 'prep']);
        return false;
      }
      if (activePath === '/dashboard/review' && !
        (await this.securityPolicyService.canShowInitialReviewPage())) {
        this.router.navigate(['dashboard', 'prep']);
        return false;
      }
      if (activePath === '/dashboard/qc' && !
        (await this.securityPolicyService.canShowQCReviewPage())) {
        this.router.navigate(['dashboard', 'prep']);
        return false;
      }
      return true;
    }
    return firstValueFrom(of(true));
  }
}