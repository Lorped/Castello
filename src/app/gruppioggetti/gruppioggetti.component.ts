import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { MatError, MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatList, MatListItem } from '@angular/material/list';
import { MatOption, MatSelect } from '@angular/material/select';
import { firstValueFrom } from 'rxjs';
import {
  GruppoOggetti,
  OggettiService,
  OggettoGruppoOption,
} from '../services/index';

@Component({
  selector: 'app-gruppioggetti',
  templateUrl: './gruppioggetti.component.html',
  styleUrls: ['./gruppioggetti.component.css'],
  imports: [
    MatButton,
    MatCard,
    MatCardContent,
    MatCardTitle,
    MatError,
    MatFormField,
    MatInput,
    MatLabel,
    MatList,
    MatListItem,
    MatOption,
    MatSelect,
    ReactiveFormsModule,
    RouterLink,
  ],
})
export class GruppiOggettiComponent implements OnInit {
  private readonly oggettiService = inject(OggettiService);

  readonly form = new FormGroup({
    nomegruppo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(150)],
    }),
    pdescrizione: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(1024)],
    }),
    selezioneOggetto: new FormControl<number | null>(null),
  });

  protected readonly loading = signal(false);
  protected readonly oggetti = signal<OggettoGruppoOption[]>([]);
  protected readonly gruppi = signal<GruppoOggetti[]>([]);
  protected readonly selectedIds = signal<number[]>([]);
  protected readonly feedback = signal('');

  protected readonly oggettiSelezionati = computed(() => {
    const byId = new Map(this.oggetti().map((oggetto) => [oggetto.IDoggetto, oggetto]));
    return this.selectedIds()
      .map((id) => byId.get(id))
      .filter((oggetto): oggetto is OggettoGruppoOption => oggetto !== undefined);
  });

  protected readonly oggettiDisponibili = computed(() => {
    const selected = new Set(this.selectedIds());
    return this.oggetti().filter((oggetto) => !selected.has(oggetto.IDoggetto));
  });

  ngOnInit(): void {
    void this.loadData();
  }

  protected aggiungiOggetto(): void {
    const id = this.form.controls.selezioneOggetto.value;
    if (id === null || !this.oggettiDisponibili().some((oggetto) => oggetto.IDoggetto === id)) {
      return;
    }
    this.selectedIds.update((ids) => [...ids, id]);
    this.form.controls.selezioneOggetto.reset(null);
  }

  protected rimuoviOggetto(id: number): void {
    this.selectedIds.update((ids) => ids.filter((selectedId) => selectedId !== id));
  }

  protected async creaGruppo(): Promise<void> {
    if (this.form.invalid || this.selectedIds().length < 2) {
      this.form.markAllAsTouched();
      this.feedback.set('Inserisci nome ed esito e seleziona almeno due oggetti.');
      return;
    }

    const { nomegruppo, pdescrizione } = this.form.getRawValue();
    const nome = nomegruppo.trim();
    const esito = pdescrizione.trim();
    if (!nome || !esito) {
      this.feedback.set('Nome del gruppo ed esito speciale non possono essere vuoti.');
      return;
    }

    const oggetti = this.oggettiSelezionati()
      .map((oggetto) => oggetto.nome)
      .join(', ');
    if (!window.confirm(`Confermi la creazione di "${nome}" con gli oggetti: ${oggetti}?`)) {
      return;
    }

    this.loading.set(true);
    this.feedback.set('');
    try {
      const response = await firstValueFrom(
        this.oggettiService.managegruppioggetti({
          azione: 'crea',
          nomegruppo: nome,
          pdescrizione: esito,
          IDoggetti: this.selectedIds(),
        }),
      );
      if (!response.ok) {
        throw new Error(response.errore ?? 'Impossibile creare il gruppo.');
      }

      this.form.reset({
        nomegruppo: '',
        pdescrizione: '',
        selezioneOggetto: null,
      });
      this.selectedIds.set([]);
      try {
        await this.loadGroups();
        this.feedback.set('Gruppo creato.');
      } catch (error) {
        this.feedback.set(
          `Gruppo creato, ma non è stato possibile aggiornare la lista: ${this.getErrorMessage(error, 'errore di aggiornamento.')}`,
        );
      }
    } catch (error) {
      this.feedback.set(this.getErrorMessage(error, 'Impossibile creare il gruppo.'));
    } finally {
      this.loading.set(false);
    }
  }

  protected async eliminaGruppo(gruppo: GruppoOggetti): Promise<void> {
    if (!window.confirm(`Eliminare il gruppo "${gruppo.nomegruppo}"?`)) {
      return;
    }

    this.loading.set(true);
    this.feedback.set('');
    try {
      const response = await firstValueFrom(
        this.oggettiService.managegruppioggetti({
          azione: 'elimina',
          IDgruppo: gruppo.IDgruppo,
        }),
      );
      if (!response.ok) {
        throw new Error(response.errore ?? 'Impossibile eliminare il gruppo.');
      }
      this.gruppi.update((gruppi) =>
        gruppi.filter((item) => item.IDgruppo !== gruppo.IDgruppo),
      );
      this.feedback.set('Gruppo eliminato.');
    } catch (error) {
      this.feedback.set(this.getErrorMessage(error, 'Impossibile eliminare il gruppo.'));
    } finally {
      this.loading.set(false);
    }
  }

  private async loadData(): Promise<void> {
    this.loading.set(true);
    this.feedback.set('');
    try {
      const [oggettiResponse, gruppiResponse] = await Promise.all([
        firstValueFrom(this.oggettiService.listoggettiPrestampa()),
        firstValueFrom(this.oggettiService.getgruppioggetti()),
      ]);
      if (!gruppiResponse.ok || !gruppiResponse.gruppi) {
        throw new Error(gruppiResponse.errore ?? 'Impossibile caricare i gruppi.');
      }

      this.oggetti.set(
        oggettiResponse.map((item) => ({
          IDoggetto: Number(item.IDoggetto),
          nome: item.nome,
        })),
      );
      this.gruppi.set(gruppiResponse.gruppi);
    } catch (error) {
      this.feedback.set(this.getErrorMessage(error, 'Impossibile caricare oggetti e gruppi.'));
    } finally {
      this.loading.set(false);
    }
  }

  private async loadGroups(): Promise<void> {
    const response = await firstValueFrom(this.oggettiService.getgruppioggetti());
    if (!response.ok || !response.gruppi) {
      throw new Error(response.errore ?? 'Impossibile aggiornare la lista dei gruppi.');
    }
    this.gruppi.set(response.gruppi);
  }

  private getErrorMessage(error: unknown, fallback: string): string {
    if (error instanceof HttpErrorResponse) {
      const body: unknown = error.error;
      if (
        typeof body === 'object' &&
        body !== null &&
        'errore' in body &&
        typeof body.errore === 'string'
      ) {
        return body.errore;
      }
    }
    return error instanceof Error ? error.message : fallback;
  }
}
