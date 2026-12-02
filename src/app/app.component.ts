import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';


import { Status } from './globals';


@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})


export class AppComponent implements OnInit {
  title = 'Il Castello della Follia';


  constructor( public status: Status ) { }

  ngOnInit() {}

  toggleMenu() {
    this.status.menuState = this.status.menuState === 'out' ? 'in' : 'out';
  }



}
