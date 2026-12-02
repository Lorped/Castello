import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {map} from 'rxjs/operators';

interface CheckEmailResponse {
  res: string;
}


@Injectable()
export class SignupService {
  private http = inject(HttpClient);


  checkEmail (email: string) {
    return this.http
      .get<CheckEmailResponse>('https://www.roma-by-night.it/Castello/wsPHP/checkemail.php?email=' + email)
      .pipe(map(data => data.res));
  }


  sendregistra (myobj: Record<string, unknown>) {
      return this.http.post<unknown>('https://www.roma-by-night.it/Castello/wsPHP/sendregistra.php', {
        myobj: myobj
      });
  }

}
