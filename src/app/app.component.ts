import { Component, inject } from '@angular/core';


import { Status } from './globals';
import { RouterOutlet } from '@angular/router';


@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    imports: [RouterOutlet]
})


export class AppComponent {
  status = inject(Status);

  title = 'Il Castello della Follia';

  toggleMenu() {
    this.status.menuState = this.status.menuState === 'out' ? 'in' : 'out';
  }



}
