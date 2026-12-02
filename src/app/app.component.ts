import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatNavList, MatListItem } from '@angular/material/list';
import { MatDrawer, MatDrawerContainer, MatDrawerContent } from '@angular/material/sidenav';
import { MatToolbar } from '@angular/material/toolbar';
import { AuthenticationService } from './services/authentication.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    imports: [RouterLink, RouterOutlet, MatIconButton, MatIcon, MatNavList, MatListItem, MatDrawer, MatDrawerContainer, MatDrawerContent, MatToolbar]
})
export class AppComponent {
  protected readonly authenticationService = inject(AuthenticationService);
  title = 'Il Castello della Follia';
}
