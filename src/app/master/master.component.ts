import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatButton } from '@angular/material/button';

@Component({
    selector: 'app-master',
    templateUrl: './master.component.html',
    styleUrls: ['./master.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, MatButton]
})
export class MasterComponent {
  private router = inject(Router);



  gotostat() {
    this.router.navigate(['stat']);
  }
  gotooggetti() {
    this.router.navigate(['oggettilist']);
  }
  gotomagie() {
    this.router.navigate(['magielist']);
  }
  gotopg() {
    this.router.navigate(['personaggilist']);
  }
  gotolistscan() {
    this.router.navigate(['listscan']);
  }
  logout(){
    this.router.navigate(['login']);
  }
}
