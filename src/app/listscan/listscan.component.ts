import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { Listscan, Listpaired , Listrisposte, OggettiService } from '../services/index';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatButton } from '@angular/material/button';
import { NgClass, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-listscan',
    templateUrl: './listscan.component.html',
    styleUrls: ['./listscan.component.css'],
    imports: [MatToolbar, MatCard, MatCardContent, MatCardTitle, MatDivider, MatButton, NgClass, RouterLink, DatePipe]
})
export class ListscanComponent implements OnInit {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private oggetti = inject(OggettiService);


  listascan: Listscan[] = [];
  listapaired: Listpaired[] = [];
  listrisposte: Listrisposte[] = [];
  listenigmi: Listrisposte[] = [];
  order = 1;
  propertyName = '';
  propertyName2 = '';
  propertyName3 = '';
  propertyName4 = '';

  ngOnInit() {
    this.loadData();

    const channel = new window.BroadcastChannel('my-channel2');
      channel.addEventListener('message', (event: MessageEvent) => {
        console.log("Received message from channel 2:", event.data);
        this.loadData();
    });
      
  }

  cleanscan() {
    this.oggetti.cleanscan()
      .subscribe(res => {
        console.log("Cleanscan response:", res);
        this.loadData();
      });
  }

  loadData() {
    this.oggetti.listscan()
      .subscribe(res => {
        // console.log(res);
        this.listascan = res.scan;
        this.listapaired = res.paired;
        this.listrisposte = res.risposte;
        this.listenigmi = res.enigmi;

        //console.log(this.listapaired);

        this.listapaired.forEach(element => {
          // Do something with each element
          if (element.nome1 > element.nome2) {
            const x = element.nome1;
            element.nome1 = element.nome2;
            element.nome2 = x;
          }
        });
        this.changeDetectorRef.markForCheck();
      });

  }

  sortBy ( prop: keyof Listscan) {
    this.propertyName = prop;
    this.listascan.sort ( (a, b) => {
      return (a[prop] > b[prop]) ? this.order : (-1) * this.order ;
    });
    this.order = -1 * this.order;

    // console.log(this.order);
  }

  sortBy2 ( prop: keyof Listpaired) {
    this.propertyName2 = prop;
    this.listapaired.sort ( (a, b) => {
      return (a[prop] > b[prop]) ? this.order : (-1) * this.order ;
    });
    this.order = -1 * this.order;

    // console.log(this.order);
  }

  sortBy3 ( prop: keyof Listrisposte) {
    this.propertyName3 = prop;
    this.listrisposte.sort ( (a, b) => {
      return (a[prop] > b[prop]) ? this.order : (-1) * this.order ;
    });
    this.order = -1 * this.order;

    // console.log(this.order);
  }

  sortBy4 ( prop: keyof Listrisposte) {
    this.propertyName4 = prop;
    this.listenigmi.sort ( (a, b) => {
      return (a[prop] > b[prop]) ? this.order : (-1) * this.order ;
    });
    this.order = -1 * this.order;

    // console.log(this.order);
  }

}
