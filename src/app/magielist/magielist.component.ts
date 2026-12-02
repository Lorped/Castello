import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { Magia, OggettiService } from '../services/index';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatButton } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatInput } from '@angular/material/input';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-magielist',
    templateUrl: './magielist.component.html',
    styleUrls: ['./magielist.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, MatDivider, MatButton, FormsModule, MatFormField, MatInput, RouterLink]
})
export class MagielistComponent implements OnInit {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private oggetti = inject(OggettiService);



  listaoggetti: Magia[] = [];

  newnome = '';
  newdescrizione = '';
  newminmiti = 10;
  newbasesan = 0 ;
  newbasemiti = 0 ;
  newbasepf = 0 ;

  ngOnInit() {

    this.caricaoggetti();

  }

  caricaoggetti() {
    this.oggetti.listmagie()
      .subscribe(res => {
        //console.log(res);
        this.listaoggetti = res;
        this.changeDetectorRef.markForCheck();
      });
  }

  doSave() {
    this.oggetti.addbasemagie(this.newnome, this.newdescrizione, this.newminmiti, this.newbasesan, this.newbasemiti, this.newbasepf)
    .subscribe(() => {
      this.newnome = '';
      this.newdescrizione = '';
      this.newminmiti = 10;
      this.newbasesan = 0 ;
      this.newbasemiti = 0 ;
      this.newbasepf = 0 ;
      this.changeDetectorRef.markForCheck();
      this.caricaoggetti();
    });
  }

  cancbase(id: number) {
    this.oggetti.cancbasemagie(id)
    .subscribe(() => {
      this.caricaoggetti();
    });

  }

  openstampaoggetti() {
    const win = window.open('wsPHP/stampamagie.php', '_blank');
    if (win) {
      win.focus();
    }
  }

}
