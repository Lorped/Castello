import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatButton } from '@angular/material/button';

@Component({
    selector: 'app-intro',
    templateUrl: './intro.component.html',
    styleUrls: ['./intro.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, MatButton]
})
export class IntroComponent {
  private router = inject(Router);



  goLogin() {
    this.router.navigate(['login']);
  }
  goRegister() {
    this.router.navigate(['register']);
  }
  gocustode() {
    this.router.navigate(['loginmaster']);
  }
}
