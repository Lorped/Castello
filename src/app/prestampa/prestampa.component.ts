import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { OggettiService } from '../services/oggetti.service';

interface RigaPrestampa {
  id: number;
  nome: string;
  selezionato: boolean;
  quantita: number | null;
}

@Component({
  selector: 'app-prestampa',
  templateUrl: './prestampa.component.html',
  styleUrl: './prestampa.component.css',
  imports: [MatButton, MatCard, MatCardContent, MatCardTitle, MatCheckbox, MatFormField, MatLabel, MatInput],
})
export class PrestampaComponent implements OnInit {
  private readonly oggettiService = inject(OggettiService);
  protected readonly righe = signal<RigaPrestampa[]>([]);
  protected readonly caricamento = signal(true);
  protected readonly errore = signal('');
  protected readonly selezionati = computed(() => this.righe().filter(riga => riga.selezionato));
  protected readonly tuttiSelezionati = computed(() =>
    this.righe().length > 0 && this.selezionati().length === this.righe().length
  );
  protected readonly validi = computed(() =>
    this.selezionati().length > 0 && this.selezionati().every(riga =>
      riga.quantita !== null && Number.isInteger(riga.quantita) && riga.quantita >= 1 && riga.quantita <= 10
    )
  );
  protected readonly datiStampa = computed(() => JSON.stringify(
    this.selezionati().map(riga => ({ IDoggetto: riga.id, quantita: riga.quantita }))
  ));
  protected readonly urlStampa = 'https://www.roma-by-night.it/Castello/wsPHP/stampaoggetti.php';

  ngOnInit(): void {
    this.oggettiService.listoggettiPrestampa().subscribe({
      next: oggetti => {
        this.righe.set(oggetti.map(oggetto => ({
          id: Number(oggetto.IDoggetto),
          nome: oggetto.nome,
          selezionato: false,
          quantita: 1,
        })));
        this.caricamento.set(false);
      },
      error: () => {
        this.errore.set('Impossibile caricare gli oggetti. Riprova più tardi.');
        this.caricamento.set(false);
      },
    });
  }

  protected selezionaTutti(selezionato: boolean): void {
    this.righe.update(righe => righe.map(riga => ({ ...riga, selezionato })));
  }

  protected seleziona(id: number, selezionato: boolean): void {
    this.righe.update(righe => righe.map(riga => riga.id === id ? { ...riga, selezionato } : riga));
  }

  protected cambiaQuantita(id: number, input: HTMLInputElement): void {
    const quantita = input.value === '' ? null : input.valueAsNumber;
    this.righe.update(righe => righe.map(riga => riga.id === id ? { ...riga, quantita } : riga));
  }
}
