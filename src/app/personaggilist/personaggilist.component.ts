import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import {  PersonaggioService } from '../services/index';
import { Personaggio } from '../globals';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatButton } from '@angular/material/button';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatDivider } from '@angular/material/divider';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatLabel, MatInput, MatHint } from '@angular/material/input';

@Component({
    selector: 'app-personaggilist',
    templateUrl: './personaggilist.component.html',
    styleUrls: ['./personaggilist.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, MatCheckbox, MatButton, NgClass, RouterLink, MatDivider, FormsModule, MatFormField, MatLabel, MatInput, MatHint]
})
export class PersonaggilistComponent implements OnInit {
  private personaggi = inject(PersonaggioService);

  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  listapg: Personaggio[] = [];
  order = 1;
  propertyName = '';

  allchecked = false;
  partialChecked = false;

  messaggio = '';
  link = '';

  ngOnInit() {
    this.personaggi.listpg()
      .subscribe(res => {
        //console.log(res);
        this.listapg = res;

        for (const personaggio of this.listapg) {
          personaggio.selected = false;
        }
        this.changeDetectorRef.markForCheck();
      });
  }
  sortBy ( prop: keyof Personaggio) {
    this.propertyName = prop;
    this.listapg.sort ( (a, b) => {
      return (a[prop] > b[prop]) ? this.order : (-1) * this.order ;
    });
    this.order = -1 * this.order;

    // console.log(this.order);
  }

  checked(item: Personaggio) {
    
    item.selected = !item.selected;

    //console.log(item.NomePG , item.selected);
    // Handle checkbox change event
    if (item.selected) {
      this.partialChecked = false;
      this.allchecked = true;
      for (const personaggio of this.listapg) {
        if (!personaggio.selected) {
          this.partialChecked = true;
          this.allchecked = false;
          break;
        }
      }
    } else {
      this.allchecked = false;
      this.partialChecked = false;
        for (const personaggio of this.listapg) {
        if (personaggio.selected) {
          this.partialChecked = true;
          break;
        }
      }
    }
  }
  doallchecked(){
    this.allchecked = !this.allchecked;
    this.partialChecked = false;

    for (const personaggio of this.listapg) {
      personaggio.selected = this.allchecked;
    }
  }


  inviamessaggio(){
    if (this.messaggio.trim() === '') {
      return;
    }

    const selectedCharacters = this.listapg.filter(item => item.selected);
    if (selectedCharacters.length === 0) {
      return;
    }

    const payload = {
      messaggio: this.messaggio,
      link: this.link,
      personaggi: selectedCharacters
    };

    this.personaggi.inviamessaggio(payload)
      .subscribe(response => {
        console.log('Messaggio inviato con successo:', response);
        this.messaggio = '';
        this.link = '';
        this.allchecked = false;
        this.partialChecked = false;
        this.listapg.forEach(item => item.selected = false);
        this.changeDetectorRef.markForCheck();
      }, error => {
        console.error('Errore durante l\'invio del messaggio:', error);
      });
  }

}
