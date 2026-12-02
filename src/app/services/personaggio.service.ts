import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Personaggio } from '../globals';
// import 'rxjs/add/operator/map';



/*
export class Personaggio {
 IDutente = 0 ;
 NomePG = '' ;
 CognomePG = '';
 IDprofessione = 0 ;
 nomeprofessione = ''; //da LEFT JOIN
 DescProfessione = '' ;
 Miti = 0 ;
 Sanita = 0 ;
 PF = 0 ;
 URLimg = '' ;
 descbp = '' ;
 nomespecial = '';

};
*/



@Injectable()
export class PersonaggioService {
  private http = inject(HttpClient);



  listpg () {
    return this.http.get<Personaggio[]>('https://www.roma-by-night.it/Castello/wsPHP/listutenti.php' );
  }

  inviamessaggio(payload: { messaggio: string; link: string; personaggi: Personaggio[] }) {
    return this.http.post<unknown>('https://www.roma-by-night.it/Castello/wsPHP/inviamessaggio.php', payload);
  }

}
