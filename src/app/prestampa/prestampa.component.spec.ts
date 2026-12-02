import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MatCheckbox } from '@angular/material/checkbox';
import { of, throwError } from 'rxjs';
import { Oggetto, OggettiService } from '../services/oggetti.service';
import { PrestampaComponent } from './prestampa.component';

describe('PrestampaComponent', () => {
  const oggetti = [
    { ogg: { IDoggetto: 1, nome: 'Chiave' } },
    { ogg: { IDoggetto: 2, nome: 'Libro' } },
  ] as Oggetto[];

  it('submits only selected objects with valid quantities', () => {
    TestBed.configureTestingModule({
      imports: [PrestampaComponent],
      providers: [{ provide: OggettiService, useValue: { listoggetti: () => of(oggetti) } }],
    });
    const fixture = TestBed.createComponent(PrestampaComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const checkboxes = fixture.debugElement.queryAll(By.directive(MatCheckbox));
    const button = root.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const payload = root.querySelector<HTMLInputElement>('input[name="righe"]')!;
    const quantity = root.querySelector<HTMLInputElement>('input[type="number"]')!;

    expect(button.disabled).toBe(true);
    checkboxes[1].nativeElement.querySelector('input').click();
    fixture.detectChanges();
    quantity.value = '3';
    quantity.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(button.disabled).toBe(false);
    expect(JSON.parse(payload.value)).toEqual([{ IDoggetto: 1, quantita: 3 }]);
    expect(root.querySelector('form')?.getAttribute('target')).toBe('_blank');
    expect(root.querySelector('form')?.getAttribute('method')).toBe('post');
    expect(root.querySelector('form')?.getAttribute('action'))
      .toBe('https://www.roma-by-night.it/Castello/wsPHP/stampaoggetti.php');

    for (const invalid of ['', '0', '11', '1.5']) {
      quantity.value = invalid;
      quantity.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(button.disabled).toBe(true);
    }
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('numero intero da 1 a 10');

    checkboxes[0].nativeElement.querySelector('input').click();
    fixture.detectChanges();
    expect(JSON.parse(payload.value)).toEqual([
      { IDoggetto: 1, quantita: 1.5 },
      { IDoggetto: 2, quantita: 1 },
    ]);
  });

  it('shows an error when the objects cannot be loaded', () => {
    TestBed.configureTestingModule({
      imports: [PrestampaComponent],
      providers: [{ provide: OggettiService, useValue: { listoggetti: () => throwError(() => new Error('offline')) } }],
    });
    const fixture = TestBed.createComponent(PrestampaComponent);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('[role="alert"]')?.textContent)
      .toContain('Impossibile caricare gli oggetti');
  });
});
