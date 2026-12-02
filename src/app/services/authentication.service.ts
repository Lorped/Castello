import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
// import 'rxjs/add/operator/map' ;

export interface LoginResponse {
  IDutente: number | string;
}


@Injectable()
export class AuthenticationService {
  private http = inject(HttpClient);


  login(email: string, password: string) {
    return this.http.post<LoginResponse[]>('https://www.roma-by-night.it/Castello/wsPHP/login.php', {
      email: email,
      password: password
    });
  }
  loginmaster(email: string, password: string) {
    return this.http.post<LoginResponse[]>('https://www.roma-by-night.it/Castello/wsPHP/loginmaster.php', {
      email: email,
      password: password
    });
  }


  logout() {
    // remove user from local storage to log user out
    sessionStorage.removeItem('CastelloUser');
    sessionStorage.removeItem('CastelloMaster');
  }
}
