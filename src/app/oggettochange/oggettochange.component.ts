import { ChangeDetectorRef, Component, OnInit, ViewChild, inject } from '@angular/core';
import {
  BpEffettoOption,
  Oggetto,
  OggettoPairOption,
  OggettiService,
  ProfessioneEffettoOption,
  SpecialEffettoOption,
} from '../services/index';
import { SchedaService } from '../services/index';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgForm, FormsModule } from '@angular/forms';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatFormField, MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { MatSelect, MatOption } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';

@Component({
    selector: 'app-oggettochange',
    templateUrl: './oggettochange.component.html',
    styleUrls: ['./oggettochange.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, FormsModule, MatFormField, MatInput, MatButton, MatSelect, MatOption, MatSlideToggle, RouterLink]
})
export class OggettochangeComponent implements OnInit {
private readonly changeDetectorRef = inject(ChangeDetectorRef);
private oggettiService = inject(OggettiService);
private route = inject(ActivatedRoute);
private scheda = inject(SchedaService);

@ViewChild('oggettoForm', { static: true }) oggettoForm!: NgForm;

  oggetto!: Oggetto;
  professioni: ProfessioneEffettoOption[] = [];
  special: SpecialEffettoOption[] = [];
  bp: BpEffettoOption[] = [];

  neweffsan = 0 ;
  neweffmiti = 0 ;
  neweffpf = 0 ;
  neweffdescrizione = '';
  neweffselect = 0;


  neweffsanspec = 0 ;
  neweffmitispec = 0 ;
  neweffpfspec = 0 ;
  neweffdescrizionespec = '';
  neweffselectspec = 0;

  neweffsanbp = 0 ;
  neweffmitibp = 0 ;
  neweffpfbp = 0 ;
  neweffselectbp = 0;
  neweffdescrizionebp = '';


  oggettipair: OggettoPairOption[] = [];

  newpairsan = 0 ;
  newpairmiti = 0 ;
  newpairpf = 0 ;
  newpairdescrizione = '';
  newpairselect = 0;

  newrispsan = 0;
  newrispmiti = 0;
  newrisppf = 0;



  newflagdomanda = false;
  newdomanda = '';
  newr1 = '';
  newr2 = '';


  newflagpassword = false;
  newrichiesta = '';
  newpassword = '';
  newpasswdok = '';

  private getRouteId(): number {
    const idParam = this.route.snapshot.paramMap.get('id');
    return Number(idParam ?? 0);
  }

  ngOnInit() {

    this.getOggetto();
    this.getProfessioni();
    this.getSpecial();
    this.getBP();
    this.getOggetti();
  }

  getProfessioni(): void {
    const id = this.getRouteId();

      this.oggettiService.getprofessionieff( id)
      .subscribe(data => {
        this.professioni = data;
        this.changeDetectorRef.markForCheck();
      });
  }

  getSpecial(): void {
    const id = this.getRouteId();

      this.oggettiService.getspecialeff( id)
      .subscribe(data => {
        this.special = data;
        this.changeDetectorRef.markForCheck();
      });
  }

  getBP(): void {
    const id = this.getRouteId();

      this.oggettiService.getbpeff( id)
      .subscribe(data => {
        this.bp = data;
        this.changeDetectorRef.markForCheck();
      });
  }

  getOggetti(): void {
    const id = this.getRouteId();

      this.oggettiService.getoggettipair( id)
      .subscribe(data => {
        this.oggettipair = data;
        this.changeDetectorRef.markForCheck();
      });
  }


  getOggetto(): void {
    const id = this.getRouteId();
    this.oggettiService.getoggetto(id)
      .subscribe(res => {
        this.oggetto = res[0];

        this.oggetto.ogg.flagdomanda = Number(this.oggetto.ogg.flagdomanda);
        this.oggetto.ogg.flagpassword = Number(this.oggetto.ogg.flagpassword);

        console.log(this.oggetto.ogg);

        this.newflagdomanda = (this.oggetto.ogg.flagdomanda == 1);
        this.newdomanda = this.oggetto.ogg.domanda;
        this.newr1 = this.oggetto.ogg.r1;
        this.newr2 = this.oggetto.ogg.r2;
        this.newrispsan = this.oggetto.ogg.rispsan;
        this.newrispmiti = this.oggetto.ogg.rispmiti;
        this.newrisppf = this.oggetto.ogg.risppf;

        this.newflagpassword = (this.oggetto.ogg.flagpassword == 1);
        this.newrichiesta = this.oggetto.ogg.richiesta;
        this.newpassword = this.oggetto.ogg.password;
        this.newpasswdok = this.oggetto.ogg.passwdok;
        //console.log(this.oggetto.ogg);

        console.log(this.newflagdomanda);
        console.log(this.newflagpassword);
        this.changeDetectorRef.markForCheck();
      });
  }

  doSave() {

    if (this.neweffselect != 0 ) {
      this.oggettiService.addeffetto(this.oggetto.ogg.IDoggetto, this.neweffselect, this.neweffdescrizione, this.neweffsan, this.neweffmiti, this.neweffpf )
      .subscribe(() => {
        this.neweffsan = 0 ;
        this.neweffmiti = 0 ;
        this.neweffpf = 0 ;
        this.neweffdescrizione = '';
        this.neweffselect = 0;
        this.getOggetto();
        this.getProfessioni();
        this.oggettoForm.form.markAsPristine();
        this.oggettoForm.form.markAsUntouched();
        this.changeDetectorRef.markForCheck();
      });
    }

    if (this.neweffselectspec != 0 ) {
      this.oggettiService.addeffettospec(this.oggetto.ogg.IDoggetto, this.neweffselectspec, this.neweffdescrizionespec, this.neweffsanspec, this.neweffmitispec, this.neweffpfspec )
      .subscribe(() => {
        this.neweffsanspec = 0 ;
        this.neweffmitispec = 0 ;
        this.neweffpfspec = 0 ;
        this.neweffdescrizionespec = '';
        this.neweffselectspec = 0;
        this.getOggetto();
        this.getProfessioni();
        this.getSpecial();
        this.oggettoForm.form.markAsPristine();
        this.oggettoForm.form.markAsUntouched();
        this.changeDetectorRef.markForCheck();
      });
    }

    if (this.neweffselectbp != 0 ) {
      this.oggettiService.addeffettobp(this.oggetto.ogg.IDoggetto, this.neweffselectbp, this.neweffdescrizionebp, this.neweffsanbp, this.neweffmitibp, this.neweffpfbp )
      .subscribe(() => {
        this.neweffsanbp = 0 ;
        this.neweffmitibp = 0 ;
        this.neweffpfbp = 0 ;
        this.neweffdescrizionebp = '';
        this.neweffselectbp = 0;
        this.getOggetto();
        this.getProfessioni();
        this.getSpecial();
        this.getBP();
        this.oggettoForm.form.markAsPristine();
        this.oggettoForm.form.markAsUntouched();
        this.changeDetectorRef.markForCheck();
      });
    }


    if (this.newpairselect != 0 ) {
      this.oggettiService.addpair(this.oggetto.ogg.IDoggetto, this.newpairselect, this.newpairdescrizione, this.newpairsan, this.newpairmiti, this.newpairpf )
      .subscribe(() => {
        this.newpairsan = 0 ;
        this.newpairmiti = 0 ;
        this.neweffpf = 0 ;
        this.newpairdescrizione = '';
        this.newpairselect = 0;
        this.getOggetto();
        this.getOggetti();
        this.oggettoForm.form.markAsPristine();
        this.oggettoForm.form.markAsUntouched();
        this.changeDetectorRef.markForCheck();
      });
    }

if (this.newflagdomanda == false) {
        this.newdomanda = '';
        this.newr1 = '';
        this.newr2 = '';
        this.newrispsan = 0;
        this.newrispmiti = 0;
        this.newrisppf = 0;
      }

  if (this.newflagpassword == false) {
        this.newrichiesta = '';
        this.newpassword = '';
        this.newpasswdok = '';
      }

    this.oggettiService.changebase(this.oggetto.ogg.IDoggetto,
      this.oggetto.ogg.nome, this.oggetto.ogg.descrizione,
      this.oggetto.ogg.basesan, this.oggetto.ogg.basemiti, this.oggetto.ogg.basepf ,
      this.newflagdomanda, this.newdomanda, this.newr1, this.newr2,
      this.newrispsan, this.newrispmiti, this.newrisppf ,
      this.newflagpassword, this.newrichiesta, this.newpassword, this.newpasswdok)
    .subscribe(() => {
      
      this.oggettoForm.form.markAsPristine();
      this.oggettoForm.form.markAsUntouched();
      this.changeDetectorRef.markForCheck();
    });

    //this.oggettoForm.reset();
    //this.oggettoForm.form.markAsPristine();

  }



  delEff(id: number) {
    this.oggettiService.canceffetto(id)
    .subscribe(() => {
      this.getOggetto();
      this.getProfessioni();
    });
  }

  delPair(id: number) {
    this.oggettiService.cancpair(id, this.oggetto.ogg.IDoggetto)
    .subscribe(() => {
      this.getOggetto();
      this.getOggetti();
    });
  }


}
