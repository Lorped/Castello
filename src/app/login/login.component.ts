import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { AuthenticationService } from '../services/index';
import { Router, RouterLink } from '@angular/router';


import { Status } from '../globals';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatFormField, MatInput, MatError, MatSuffix } from '@angular/material/input';
import { MatIconButton, MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, MatFormField, MatInput, ReactiveFormsModule, MatError, MatIconButton, MatSuffix, MatIcon, MatButton, RouterLink]
})
export class LoginComponent implements OnInit {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private authenticationService = inject(AuthenticationService);
  private router = inject(Router);
  private status = inject(Status);


  errmsg = '';
  returnUrl = '';

  loginFormGroup = new FormGroup ({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  hide = true;

  ngOnInit() {
    this.authenticationService.logout();
  }

  togglePasswordVisibility(event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.hide = !this.hide;
  }

  doLogin() {
    const { email, password } = this.loginFormGroup.getRawValue();
    this.authenticationService.login(email, password)
      .subscribe(
        data => {

          this.status.IDutente = Number(data[0].IDutente);
          sessionStorage.setItem('CastelloUser', String(data[0].IDutente));
          this.router.navigate(['main']);
        },
        error => {
          if (error.status == 401) {
            this.errmsg = "Errore di autenticazione";
          } else {
            this.errmsg = "Server Error";
          }
          this.changeDetectorRef.markForCheck();
        });
  }

}
