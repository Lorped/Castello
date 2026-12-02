import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { Oggetto, OggettiService } from '../services/index';
import { FormsModule } from '@angular/forms';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatRadioGroup, MatRadioButton } from '@angular/material/radio';
import { MatFormField, MatInput } from '@angular/material/input';

@Component({
    selector: 'app-oggettilist',
    templateUrl: './oggettilist.component.html',
    styleUrls: ['./oggettilist.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, MatDivider, MatButton, RouterLink, FormsModule, MatRadioGroup, MatRadioButton, MatFormField, MatInput]
})





export class OggettilistComponent implements OnInit {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private oggetti = inject(OggettiService);




  listaoggetti: Oggetto[] = [];

  listafissomobile: { id: string, nome: string, def: boolean }[] = [
    {id: 'f', nome: 'Fisso', def: true} ,
    {id: 'm', nome: 'Mobile', def: false} ,
    {id: 'i', nome: 'Indir.', def: false} ,
    {id: 'e', nome: 'Enigma', def: false} 
  ];

  fissomobile = 'f';

  
  newnome = '';
  newdescrizione = '';
  newbasesan = 0 ;
  newbasemiti = 0 ;
  newbasepf = 0 ;

  ngOnInit() {

    this.caricaoggetti();

  }

  caricaoggetti() {
    this.oggetti.listoggetti()
      .subscribe(res => {
        console.log(res);
        this.listaoggetti = res;
        this.changeDetectorRef.markForCheck();
      });
  }

  doSave() {
    this.oggetti.addbase(this.newnome, this.newdescrizione, this.newbasesan, this.newbasemiti, this.newbasepf, this.fissomobile)
    .subscribe(() => {
      this.newnome = '';
      this.newdescrizione = '';
      this.newbasesan = 0 ;
      this.newbasemiti = 0 ;
      this.newbasepf = 0 ;
      this.fissomobile = 'f';
      this.changeDetectorRef.markForCheck();
      this.caricaoggetti();
    });
  }

  cancbase(id: number) {
    this.oggetti.cancbase(id)
    .subscribe(() => {
      this.caricaoggetti();
    });

  }

  openstampaoggetti() {
    const win = window.open("wsPHP/stampaoggetti.php", '_blank');
    if (win) {
      win.focus();
    }
  }


}
