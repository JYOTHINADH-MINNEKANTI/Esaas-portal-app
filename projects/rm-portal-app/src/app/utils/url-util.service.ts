import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterStateSnapshot } from '@angular/router';


@Injectable({
  providedIn: 'root',
})
export class UrlUtilService {
  private static BASE_API_URL = '/api/erim';
  private static BASE_AUTH_URL = '/api/auth';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
  }

  getOriginUrl() {
    return window.location.origin;
  }

  getBaseAuthUrl() {
    return UrlUtilService.BASE_AUTH_URL;
  }

  getBaseApiUrl() {
    return UrlUtilService.BASE_API_URL;
  }

  getHomeUrl() {
    console.log("---getHomeUrl---- " + this.getOriginUrl() + ((isPlatformBrowser(this.platformId) && document.querySelector('base')?.getAttribute('href')) ?? ""))
    return this.getOriginUrl() + ((isPlatformBrowser(this.platformId) && document.querySelector('base')?.getAttribute('href')) ?? "");
  }

  getActivePageUrl(state: RouterStateSnapshot) {
    console.log("active page url ----- " + this.getHomeUrl() + state.url);
    return this.getHomeUrl() + state.url + "/";
  }
}
