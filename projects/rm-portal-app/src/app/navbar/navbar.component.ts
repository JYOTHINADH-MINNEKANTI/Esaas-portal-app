import { Component } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { UserComponent } from '../user/user.component';
import { TagModule } from 'primeng/tag';

@Component({
    selector: 'app-navbar',
    imports: [MenubarModule, ButtonModule, OverlayPanelModule, UserComponent, TagModule],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

}
