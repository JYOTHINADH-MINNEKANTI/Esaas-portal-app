import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { UserService } from '../utils/user.service';
import { isPlatformBrowser } from '@angular/common';
import { User } from '../DTO/user.model';
import { ButtonModule } from 'primeng/button';
import { UrlUtilService } from '../utils/url-util.service';
import { ChipModule } from 'primeng/chip';
import { AvatarModule } from 'primeng/avatar';

@Component({
    selector: 'app-user',
    imports: [ButtonModule, ChipModule, AvatarModule],
    templateUrl: './user.component.html',
    styleUrl: './user.component.scss'
})
export class UserComponent implements OnInit {

  user!: User;

  constructor(private keycloakService: KeycloakService,
    private userService: UserService, @Inject(PLATFORM_ID) private platformId: Object,
    private readonly urlUtilService: UrlUtilService,) {
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.userService.getUserInfo().subscribe((user: User) => {
        this.user = user;
        console.log(user);
      });
    }
  }

  logout() {
    this.keycloakService.logout(this.urlUtilService.getHomeUrl());
  }
}
