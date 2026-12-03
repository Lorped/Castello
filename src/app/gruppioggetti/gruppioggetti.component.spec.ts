import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Oggetto } from '../services/oggetti.service';
import { OggettiService } from '../services/oggetti.service';
import { GruppiOggettiComponent } from './gruppioggetti.component';

describe('GruppiOggettiComponent', () => {
  const firstObject = new Oggetto();
  firstObject.ogg.IDoggetto = 11;
  firstObject.ogg.nome = 'Chiave';

  const secondObject = new Oggetto();
  secondObject.ogg.IDoggetto = 22;
  secondObject.ogg.nome = 'Scrigno';

  const oggettiService = {
    listoggettiPrestampa: vi.fn(() => of([
      { IDoggetto: firstObject.ogg.IDoggetto, nome: firstObject.ogg.nome },
      { IDoggetto: secondObject.ogg.IDoggetto, nome: secondObject.ogg.nome },
    ])),
    getgruppioggetti: vi.fn(() => of({ ok: true, gruppi: [] })),
    managegruppioggetti: vi.fn(() => of({ ok: true, IDgruppo: 5 })),
  };

  beforeEach(async () => {
    oggettiService.listoggettiPrestampa.mockClear();
    oggettiService.getgruppioggetti.mockClear();
    oggettiService.managegruppioggetti.mockClear();
    await TestBed.configureTestingModule({
      imports: [GruppiOggettiComponent],
      providers: [{ provide: OggettiService, useValue: oggettiService }],
    }).compileComponents();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('creates a group only after selecting at least two distinct objects and confirming', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const fixture = TestBed.createComponent(GruppiOggettiComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    fixture.detectChanges();

    const component = fixture.componentInstance;
    const root = fixture.nativeElement as HTMLElement;
    component.form.controls.nomegruppo.setValue('La coppia');
    component.form.controls.pdescrizione.setValue('Un passaggio segreto si apre.');

    component.form.controls.selezioneOggetto.setValue(11);
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.add-object button')?.click();
    component.form.controls.selezioneOggetto.setValue(22);
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.add-object button')?.click();
    fixture.detectChanges();

    expect(root.querySelector('mat-list')?.textContent).toContain('Chiave');
    expect(root.querySelector('mat-list')?.textContent).toContain('Scrigno');
    expect(component.form.valid).toBe(true);
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await fixture.whenStable();

    expect(window.confirm).toHaveBeenCalled();
    expect(oggettiService.managegruppioggetti).toHaveBeenCalledWith({
      azione: 'crea',
      nomegruppo: 'La coppia',
      pdescrizione: 'Un passaggio segreto si apre.',
      IDoggetti: [11, 22],
    });
  });
});
