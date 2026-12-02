import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, AbstractControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SignupService } from '../services/signup.service';
import { Router, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatFormField, MatLabel, MatInput, MatError, MatSuffix } from '@angular/material/input';
import { MatIconButton, MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatCheckbox } from '@angular/material/checkbox';

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, FormsModule, ReactiveFormsModule, MatFormField, MatLabel, MatInput, MatError, MatIconButton, MatSuffix, MatIcon, MatCheckbox, MatButton, RouterLink]
})
export class RegisterComponent implements OnInit {
  private signupService = inject(SignupService);
  private router = inject(Router);



  accetta = '';

  registrationForm!: FormGroup;

  hide = true;

  ngOnInit() {


    this.registrationForm = new FormGroup ({
      regname: new FormControl('', [
        Validators.required,
        Validators.pattern('^[A-Za-zàèìòù \']+$')
      ]),

      regemail: new FormControl('', [
        Validators.required,
        Validators.email
      ], [
        this.validateEmailNotTaken.bind(this)
      ]),

      password: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern('^.*((\\d.*[a-zA-Z])|([a-zA-Z].*\\d)).*$')
      ]),

      password2: new FormControl('', [
        Validators.required
      ]),

      check: new FormControl('', [
        Validators.required
      ])
    });


    this.password2.addValidators( () => {
     if (!this.password2.value) return null;

     return this.password.value === this.password2.value ? null: {mismatch : true};
    });

  }

  get regname(): AbstractControl {
      return this.registrationForm.get('regname') as AbstractControl;
  }
  get regemail(): AbstractControl {
      return this.registrationForm.get('regemail') as AbstractControl;
  }
  get password(): AbstractControl {
      return this.registrationForm.get('password') as AbstractControl;
  }
  get password2(): AbstractControl {
      return this.registrationForm.get('password2') as AbstractControl;
  }
  get check(): AbstractControl {
      return this.registrationForm.get('check') as AbstractControl;
  }

  validateEmailNotTaken(control: AbstractControl) {
    return this.signupService.checkEmail(control.value)
    .pipe( map(res => {
      return res === 'OK' ? null : { emailTaken: true };
    }));
  }

  doRegister() {
    const myobj = {
      'regname': this.regname.value,
      'regemail': this.regemail.value,
      'passwd': this.password.value
    };

    this.signupService.sendregistra(myobj)
    .subscribe(() => {
      this.router.navigate(['']);
    });
  }

}
