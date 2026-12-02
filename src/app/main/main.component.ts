import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProfessioneFormOption, SchedaService, XspecialFormOption } from '../services/index';
import { Status, Personaggio} from '../globals';
import { Router } from '@angular/router';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle } from '@angular/material/card';
import { MatFormField, MatInput, MatError, MatLabel, MatSuffix, MatHint } from '@angular/material/input';
import { MatDatepickerInput, MatDatepickerToggle, MatDatepicker } from '@angular/material/datepicker';
import { MatSelect, MatOption } from '@angular/material/select';
import { MatButton } from '@angular/material/button';

@Component({
    selector: 'app-main',
    templateUrl: './main.component.html',
    styleUrls: ['./main.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, FormsModule, ReactiveFormsModule, MatFormField, MatInput, MatError, MatLabel, MatDatepickerInput, MatDatepickerToggle, MatSuffix, MatDatepicker, MatSelect, MatOption, MatHint, MatButton]
})
export class MainComponent implements OnInit {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private schedaService = inject(SchedaService);
  status = inject(Status);
  private pg = inject(Personaggio);
  private router = inject(Router);



  URLimg = 'nopicture.gif';

  unamePattern = '^[A-Za-zàèìòù \']+$';
  today: number = (new Date()).getFullYear();

  fileToUpload: File | null = null;

  personaggioForm!: FormGroup;

  professioni: ProfessioneFormOption[] = [];
  xspecial: XspecialFormOption[] = [];

  checkbonus = [ 0 , 0 , 0 ];
  checked = 0;
  checkvalue = 0;

  changecheck=0;

  minDate!: Date;
  maxDate!: Date;

  colors = [ "", "", "" ];

  ngOnInit() {

    const currentYear = new Date().getFullYear();
    this.minDate = new Date(currentYear - 90, 0, 1);
    this.maxDate = new Date(currentYear - 16, 11, 31);

    this.personaggioForm = new FormGroup ({

      NomePG: new FormControl('', [
        Validators.required,
        Validators.pattern(this.unamePattern)
      ]),
      CognomePG: new FormControl('', [
        Validators.pattern(this.unamePattern)
      ]),
      DataNascita: new FormControl('', [
        Validators.required
      ]),
      profPG: new FormControl('', [
        Validators.required
      ]),
      specPG: new FormControl('', [
        Validators.required
      ]),
      

      xspecPG: new FormControl('', []),

    });

    this.schedaService.getprofessioni()
    .subscribe(data => {
      this.professioni = data;
      this.changeDetectorRef.markForCheck();
    });

    this.schedaService.getxspecial()
    .subscribe(data => {
      this.xspecial = data;
      this.changeDetectorRef.markForCheck();
    });

  

    this.schedaService.getpg()
    .subscribe(data => {


      this.personaggioForm.patchValue({
        NomePG: data.NomePG,
        CognomePG: data.CognomePG,
        profPG: data.IDprofessione,
        specPG: data.IDspecial,
        //aaaaPG: data.aaaa,
        //mmPG: data.mm,
        //ggPG: data.gg,
        xspecPG: data.xspecpg,
        DataNascita: new Date(Number(data.aaaa), Number(data.mm) - 1, Number(data.gg))
      });

      this.URLimg = data.URLimg;
      this.checkvalue = Number(data.IDbp);
      if (this.checkvalue != 0 ) {
        const xx = (data.IDbp-1)-3*Math.floor((data.IDbp-1)/3);
        this.checkbonus[xx]=1;
        this.colors[xx]="primary";
        this.checked=1;
        this.checkvalue=data.IDbp;
      }
      this.changeDetectorRef.markForCheck();
    });

    //console.log(this.specPG);
    this.onChanges();
  }

  onChanges(): void {
    this.personaggioForm.get('profPG')?.valueChanges.subscribe(() => {

      //console.log("here");

      this.checkbonus[0] = 0;
      this.checkbonus[1] = 0;
      this.checkbonus[2] = 0;
      this.colors[0]="";
      this.colors[1]="";
      this.colors[2]="";
      this.checked = 0;
      this.changecheck = 0;
      this.personaggioForm.patchValue({
        specPG: null,
        xspecPG: 0
      });
    });
  }

  get NomePG(): FormControl {
    return this.personaggioForm.get('NomePG') as FormControl;
  }
  get CognomePG(): FormControl {
    return this.personaggioForm.get('CognomePG') as FormControl;
  }
  get DataNascita(): FormControl {
    return this.personaggioForm.get('DataNascita') as FormControl;
  }
  get profPG(): FormControl {
    return this.personaggioForm.get('profPG') as FormControl;
  }
  get specPG(): FormControl {
    return this.personaggioForm.get('specPG') as FormControl;
  }
  get xspecPG(): FormControl {
    return this.personaggioForm.get('xspecPG') as FormControl;
  }





  fileChange(event: Event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const fileToUpload = target.files?.[0];
    if (fileToUpload) {

      this.schedaService.putavatar(fileToUpload)
      .subscribe(() => {
          this.schedaService.getpg()
          .subscribe(data => {
            const xx = Date.now();
            this.URLimg = data.URLimg+'?'+xx;
            this.changeDetectorRef.markForCheck();
          });
      }, error => {
        console.log(error);
      });
    }
  }

  updatepg() {
    let xpg=0;
    if (this.specPG.value == 17 ) {  /*** studente ***/
      xpg = this.xspecPG.value;
    }
    const aaaa = this.DataNascita.value.getFullYear();
    const mm = this.DataNascita.value.getMonth() + 1;
    const gg = this.DataNascita.value.getDate();
    this.schedaService.updatepg(this.NomePG.value, this.CognomePG.value, this.profPG.value, this.specPG.value, this.checkvalue, aaaa, mm, gg , xpg)
    .subscribe(() => {
      this.personaggioForm.markAsPristine();
      this.changecheck=0;
      this.changeDetectorRef.markForCheck();
    });
  }

  getbonus (p: number, s: number) {

    for (const special of this.professioni[p].spec) {
      if (special.IDspecial === s) {
        return special.bonus;
      }
    }
    return this.professioni[p].spec[0].bonus;
  }

  docheck(i: number) {
    this.checkbonus[0] = 0;
    this.checkbonus[1] = 0;
    this.checkbonus[2] = 0;
    this.checkbonus[i] = 1;
    this.checked = 1;
    this.checkvalue = this.professioni[this.profPG.value-1].bonus[i].IDbp;

    this.changecheck=1;

    //console.log("docheck ", i);
    this.colors[0]="";
    this.colors[1]="";
    this.colors[2]="";
    this.colors[i]="primary";
  }

  logout(){
    this.router.navigate(['login']);
  }

}
