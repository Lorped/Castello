import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SchedaService } from '../services/scheda.service';
import { Personaggio } from '../globals';
import { Listscan, Listpaired, Listmagie, Listmagiex } from '../services/oggetti.service';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { DatePipe } from '@angular/common';

@Component({
    selector: 'app-personaggio',
    templateUrl: './personaggio.component.html',
    styleUrls: ['./personaggio.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, MatDivider, RouterLink, DatePipe]
})
export class PersonaggioComponent implements OnInit {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private schedaService = inject(SchedaService);
  private route = inject(ActivatedRoute);


  pgcorrente = new Personaggio;
  scancorrenti: Listscan[] = [];
  paircorrenti: Listpaired[] = [];
   magie: Listmagie[] = [];
   magielanciate: Listmagiex[] = [];

  ngOnInit() {

    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;
    if (id === null) { return; }
    this.pgcorrente.URLimg="nopicture.gif";

    this.schedaService.getpgbyID( id)
    .subscribe(data => {

      this.pgcorrente = data.pg;
      this.scancorrenti = data.scan;
      this.paircorrenti = data.pair;
      this.magie = data.magie;
      this.magielanciate = data.magiex;

      this.pgcorrente.Sanita = Number(data.pg.Sanita);
      this.pgcorrente.Miti = Number(data.pg.Miti);
      this.pgcorrente.PF = Number(data.pg.PF);
      //console.log(this.pgcorrente);
      //console.log(this.scancorrenti);
      //console.log(this.paircorrenti);
      if (Number(this.pgcorrente.gg) < 10) { this.pgcorrente.gg = '0'+this.pgcorrente.gg; }
      if (Number(this.pgcorrente.mm) < 10) { this.pgcorrente.mm = '0'+this.pgcorrente.mm; }
      this.changeDetectorRef.markForCheck();

    });

  }

  menosan() {
    this.schedaService.changesm( this.pgcorrente.IDutente , 'S', '-1')
    .subscribe(() => {
      this.pgcorrente.Sanita = this.pgcorrente.Sanita - 1;
      this.changeDetectorRef.markForCheck();
    });
  }
  piusan() {
    this.schedaService.changesm( this.pgcorrente.IDutente , 'S', '1')
    .subscribe(() => {
      this.pgcorrente.Sanita = this.pgcorrente.Sanita + 1;
      this.changeDetectorRef.markForCheck();
    });
  }
  menomiti() {
    this.schedaService.changesm( this.pgcorrente.IDutente , 'M', '-1')
    .subscribe(() => {
      this.pgcorrente.Miti = this.pgcorrente.Miti - 1;
      this.changeDetectorRef.markForCheck();
    });
  }
  piumiti() {
    this.schedaService.changesm( this.pgcorrente.IDutente , 'M', '1')
    .subscribe(() => {
      this.pgcorrente.Miti = this.pgcorrente.Miti + 1;
      if (this.pgcorrente.Miti + this.pgcorrente.Sanita > 10 ) { this.pgcorrente.Sanita-- ; }
      this.changeDetectorRef.markForCheck();
    });
  }
  menoPF() {
    this.schedaService.changesm( this.pgcorrente.IDutente , 'P', '-1')
    .subscribe(() => {
      this.pgcorrente.PF = this.pgcorrente.PF - 1;
      this.changeDetectorRef.markForCheck();
    });
  }
  piuPF() {
    this.schedaService.changesm( this.pgcorrente.IDutente , 'P', '1')
    .subscribe(() => {
      this.pgcorrente.PF = this.pgcorrente.PF + 1;
      this.changeDetectorRef.markForCheck();
    });
  }

}
