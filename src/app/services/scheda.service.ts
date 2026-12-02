import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Personaggio } from '../globals';
import { Listmagie, Listmagiex, Listpaired, Listscan } from './oggetti.service';
// import 'rxjs/add/operator/map';

export interface ProfessioneFormOption {
  prof: {
    IDprofessione: number;
    nomeprofessione: string;
    desc: string;
  };
  bonus: { IDbp: number; descbp: string }[];
  spec: { IDspecial: number; nomespecial: string; bonus: string | number }[];
}

export interface XspecialFormOption {
  IDspecialx: number;
  xbonus: string;
}

export interface PersonaggioFormData {
  NomePG: string;
  CognomePG: string;
  IDprofessione: number;
  IDspecial: number;
  IDbp: number;
  xspecpg: number;
  aaaa: number | string;
  mm: number | string;
  gg: number | string;
  URLimg: string;
}

export interface PersonaggioDetails {
  pg: Personaggio;
  scan: Listscan[];
  pair: Listpaired[];
  magie: Listmagie[];
  magiex: Listmagiex[];
}


@Injectable()
export class SchedaService {
  private http = inject(HttpClient);




  getpg () {
    const user = sessionStorage.getItem('CastelloUser') ;
    return this.http.get<PersonaggioFormData>('https://www.roma-by-night.it/Castello/wsPHP/getpg.php?id=' + user );
  }

  getpgbyID (id: number) {
    return this.http.get<PersonaggioDetails>('https://www.roma-by-night.it/Castello/wsPHP/getpgbyid.php?id=' + id );
  }

  getprofessioni () {

    return this.http.get<ProfessioneFormOption[]>('https://www.roma-by-night.it/Castello/wsPHP/getprofessioni.php' );
  }

  getxspecial () {
    return this.http.get<XspecialFormOption[]>('https://www.roma-by-night.it/Castello/wsPHP/getxspecial.php' );
  }


  changesm (id: number, cosa: string, delta: string ) {

    return this.http.get('https://www.roma-by-night.it/Castello/wsPHP/changesm.php?id=' + id + '&sm=' + cosa + '&delta=' + delta);
  }



  updatepg (aNomePG: string, aCognomePG: string, aIDprofessione: number, aIDspecial: number, aIDbp:number, aaa: number, amm:number, agg: number, xpg: number) {
    const user = sessionStorage.getItem('CastelloUser') ;

    return this.http.post<unknown>('https://www.roma-by-night.it/Castello/wsPHP/addpg.php', {
      token: user,
      NomePG: aNomePG,
      CognomePG: aCognomePG,
      IDprofessione: aIDprofessione,
      IDspecial: aIDspecial,
      IDbp: aIDbp,
      aaaa: aaa,
      mm: amm,
      gg: agg,
      xpg: xpg
    });
  }


  putavatar(fileToUpload: File) {
    const formData: FormData = new FormData();
    const user = sessionStorage.getItem('CastelloUser');
    formData.append('token', user ?? '');
    formData.append('fileKey', fileToUpload, fileToUpload.name);
    return this.http.post('https://www.roma-by-night.it/Castello/wsPHP/putavatar.php', formData );

  }

}
