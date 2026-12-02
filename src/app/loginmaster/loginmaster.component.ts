import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { AuthenticationService } from '../services/index';
import { Router, RouterLink } from '@angular/router';


import { Status } from '../globals';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

// import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
// import { getMessaging, } from '@angular/fire/messaging';
// import { AngularFireMessaging } from '@angular/fire/compat/messaging';
// import { FirebaseApp } from '@angular/fire/compat';
import {initializeApp} from 'firebase/app';
import { getMessaging , getToken , onMessage} from 'firebase/messaging';

import { environment } from "../../environments/environment";
import { HttpClient } from '@angular/common/http';
import { MatToolbar } from '@angular/material/toolbar';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatFormField, MatInput, MatError, MatSuffix } from '@angular/material/input';
import { MatIconButton, MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';


@Component({
    selector: 'app-login',
    templateUrl: './loginmaster.component.html',
    styleUrls: ['./loginmaster.component.css'],
    imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, MatFormField, MatInput, ReactiveFormsModule, MatError, MatIconButton, MatSuffix, MatIcon, MatButton, RouterLink]
})
export class LoginmasterComponent implements OnInit {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private authenticationService = inject(AuthenticationService);
  private router = inject(Router);
  private status = inject(Status);
  http = inject(HttpClient);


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

  doLogin() {
    const { email, password } = this.loginFormGroup.getRawValue();
    this.authenticationService.loginmaster(email, password)
      .subscribe(
        data => {
          this.status.IDutente = Number(data[0].IDutente);
          sessionStorage.setItem('CastelloMaster', String(data[0].IDutente));

          /***
          provideFirebaseApp(() => initializeApp(environment.firebase));
          console.log("Firebase app initialized:");
          **/
         const app = initializeApp(environment.firebase);
         console.log("Firebase app initialized:");
         console.log(app);

          Notification.requestPermission().then((permission) => {
            if (permission === 'granted') {
              console.log('Notification permission granted.');

              const messaging = getMessaging(app);
              console.log("Firebase messaging initialized:", messaging);

              getToken(messaging, { vapidKey: environment.firebase.vapidKey }).then((currentToken) => {
                if (currentToken) {
                  console.log("Current token:", currentToken);

                  const updateurl = 'https://www.roma-by-night.it/Castello/wsPHPapp/updateid.php?userid=0'+'&id='+currentToken;
                  this.http.get(updateurl).subscribe(() =>  {

                    console.log("Token updated on server:");

                    onMessage(messaging,(payload) => {
                      console.log("Received message:", payload);
                      window.alert("CASTELLO: " + payload.notification?.body);
                      const channel = new BroadcastChannel('my-channel2');
                      channel.postMessage(payload);
                    });
                    
                    //const messaging = getMessaging();
                    //console.log("Firebase messaging initialized:", messaging);
                    /*
                    this.mesg.messages.subscribe((message) => { 
                      window.alert("CASTELLO: " + message.notification?.body);
                      const channel = new BroadcastChannel('my-channel2');
                      channel.postMessage(message);
                    });
                    */

                  });
                }
                
              });


              /***
              this.mesg.requestToken.subscribe( (currentToken) => {

              });
              ***/
             
            };   
          
            this.router.navigate(['master']);

          });

          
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
