import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { Statistica } from '../globals';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';

interface StatResponse {
  registrati: number | string;
  iscritti: number | string;
  stat: Statistica[];
}

@Component({
    selector: 'app-stat',
    templateUrl: './stat.component.html',
    styleUrls: ['./stat.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, MatDivider, RouterLink]
})



export class StatComponent implements OnInit {
  private http = inject(HttpClient);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);


  stat: Statistica[] = [];
  registrati = 0;
  iscritti = 0;

  ngOnInit() {
    this.http.get<StatResponse>('https://www.roma-by-night.it/Castello/wsPHP/stat.php' )
    .subscribe(res => {
      this.registrati = Number(res.registrati);
      this.iscritti = Number(res.iscritti);
      this.stat=res.stat;
      this.changeDetectorRef.markForCheck();
    });
  }

}
