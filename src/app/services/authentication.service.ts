import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
// import 'rxjs/add/operator/map' ;

export interface LoginResponse {
  IDutente: number | string;
}


@Injectable()
export class AuthenticationService {
  private http = inject(HttpClient);
  private readonly loggedIn = signal(
    sessionStorage.getItem('CastelloUser') !== null || sessionStorage.getItem('CastelloMaster') !== null
  );
  private readonly masterLoggedIn = signal(sessionStorage.getItem('CastelloMaster') !== null);
  readonly isLoggedIn = this.loggedIn.asReadonly();
  readonly isMasterLoggedIn = this.masterLoggedIn.asReadonly();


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

  startSession(role: 'user' | 'master', userId: number | string) {
    sessionStorage.removeItem(role === 'master' ? 'CastelloUser' : 'CastelloMaster');
    sessionStorage.setItem(role === 'master' ? 'CastelloMaster' : 'CastelloUser', String(userId));
    this.loggedIn.set(true);
    this.masterLoggedIn.set(role === 'master');
  }

  logout() {
    // remove user from local storage to log user out
    sessionStorage.removeItem('CastelloUser');
    sessionStorage.removeItem('CastelloMaster');
    this.loggedIn.set(false);
    this.masterLoggedIn.set(false);
  }
}
