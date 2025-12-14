import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { CardModule } from 'primeng/card';

@Component({
    selector: 'app-home',
    imports: [NavbarComponent, CardModule],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent {
  erimUrl: string = '';
  exaUrl: string= '';
  bddUrl: string = '';
  isBrowser: any;
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      const originUrl = window.location.origin;
      this.erimUrl =  originUrl + "/erim";
      this.exaUrl =  originUrl + "/exa";
      this.bddUrl = originUrl + "/bdd"
    }
  }
}
