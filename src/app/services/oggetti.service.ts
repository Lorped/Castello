import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
// import 'rxjs/add/operator/map';

export interface ProfessioneEffettoOption {
  IDprofessione: number;
  nomeprofessione: string;
}

export interface SpecialEffettoOption {
  IDspecial: number;
  nomespecial: string;
}

export interface BpEffettoOption {
  IDbp: number;
  descbp: string;
}

export interface OggettoPairOption {
  IDoggetto: number;
  nome: string;
}

export interface OggettoGruppoOption {
  IDoggetto: number;
  nome: string;
}

export interface GruppoOggetti {
  IDgruppo: number;
  nomegruppo: string;
  pdescrizione: string;
  oggetti: OggettoGruppoOption[];
}

export interface GruppiOggettiResponse {
  ok: boolean;
  gruppi?: GruppoOggetti[];
  IDgruppo?: number;
  errore?: string;
}

export type GruppiOggettiRequest =
  | { azione: 'lista' }
  | {
      azione: 'crea' | 'modifica';
      IDgruppo?: number;
      nomegruppo: string;
      pdescrizione: string;
      IDoggetti: number[];
    }
  | { azione: 'elimina'; IDgruppo: number };

export interface OggettoPrestampa {
  IDoggetto: number | string;
  nome: string;
}

export interface ListscanResponse {
  scan: Listscan[];
  paired: Listpaired[];
  risposte: Listrisposte[];
  enigmi: Listrisposte[];
}


export class Paired  {
 IDoggetto1 = 0 ;
 IDoggetto2 = 0 ;
 desc =  '' ;
 effettopf = 0 ;
 effettomiti = 0 ;
 effettosan = 0 ;
 pdescrizione = '' ;
 IDX = 0;
 nome = '';
};

export class Effetti {
 IDeffetto = 0 ;
 IDoggetto = 0 ;
 IDprofessione = 0;
 nomeprofessione = '' ;
 IDspecial = 0;
 nomespecial = '';
 descrizione = '' ; //da LEFT JOIN
 pdescrizione = '' ;
 effettomiti = 0 ;
 effettosan = 0 ;
 effettopf = 0 ;
 descbp = '' ;
};

export class Oggetto {
  ogg: {
    IDoggetto: number;
    scan: number;
    nome: string;
    descrizione: string;
    basemiti: number;
    basesan: number;
    basepf: number;
    Tipo: string;
    flagdomanda: number;
    domanda: string;
    r1: string;
    r2: string;
    rispsan: number;
    rispmiti: number;
    risppf: number;
    flagpassword: number;
    richiesta: string;
    password: string;
    passwdok: string;
  } = {
    IDoggetto: 0,
    scan: 0,
    nome: '',
    descrizione: '',
    basemiti: 0,
    basesan: 0,
    basepf: 0,
    Tipo: 'm',
    flagdomanda: 0,
    domanda: '',
    r1: '',
    r2: '',
    rispsan: 0,
    rispmiti: 0,
    risppf: 0,
    flagpassword: 0,
    richiesta: '',
    password: '',
    passwdok: ''
  };
 eff: Effetti[] = [];
 pair: Paired[] = [];
};

export class Magia {
  IDmagia = 0 ;
  IDoggetto = 0 ;
  scan = 0;
  nome = '' ;
  minmiti = 0 ;
  descrizione = '' ;
  basemiti = 0 ;
  basesan = 0 ;
  basepf = 0 ;
};

export class Listscan  {
  IDutente = 0;
  IDoggetto = 0;
  data = '';
  NomePG = '';
  CognomePG = '';
  Miti = 0;
  Sanita = 0;
  nome = '';  //nome Oggetto
  nomeprofessione = ''; //classe prof
};

export class Listpaired  {
  nome1 = '';
  nome2 = '';
  data = '';
  NomePG = '';
  CognomePG = '';
};


export class Listmagie  {
  data = '';
  DescEstesa = '';
  compreso = '';
};

export class Listmagiex  {
  data = '';
  DescEstesa = '';
};

export class Listrisposte {
  IDutente = 0;
  NomePG = '';
  CognomePG = '';
  Risposta = "";
  Domanda = '';
  IDoggetto = 0;
  nome = '';
  data = '';
}


@Injectable()
export class OggettiService {
  private http = inject(HttpClient);



  listoggetti () {
    return this.http.get<Oggetto[]>('https://www.roma-by-night.it/Castello/wsPHP/getoggetti.php' );
  }

  listoggettiPrestampa() {
    return this.http.get<OggettoPrestampa[]>('https://www.roma-by-night.it/Castello/wsPHP/getoggetti.php?view=prestampa');
  }

  listmagie () {
    return this.http.get<Magia[]>('https://www.roma-by-night.it/Castello/wsPHP/getmagie.php' );
  }

  getoggetto (id: number) {
    return this.http.get<Oggetto[]>('https://www.roma-by-night.it/Castello/wsPHP/getoggetti.php?id=' + id );
  }

  canceffetto (id: number) {
    return this.http.get('https://www.roma-by-night.it/Castello/wsPHP/canceffetto.php?id=' + id );
  }

  cancbase (id: number) {
    return this.http.get('https://www.roma-by-night.it/Castello/wsPHP/cancbase.php?id=' + id );
  }
  cancbasemagie (id: number) {
    return this.http.get('https://www.roma-by-night.it/Castello/wsPHP/cancbasemagie.php?id=' + id );
  }

  cancpair (id1: number, id2: number) {
    return this.http.get('https://www.roma-by-night.it/Castello/wsPHP/cancpair.php?id1=' + id1 + '&id2=' + id2 );
  }

  addeffetto (IDoggetto: number, IDprofessione:number, descrizione:string, effettosan:number, effettomiti:number, effettopf:number) {
    return this.http.post('https://www.roma-by-night.it/Castello/wsPHP/addeffetto.php' , {
      IDoggetto: IDoggetto,
      IDprofessione: IDprofessione,
      descrizione: descrizione,
      effettosan: effettosan,
      effettomiti: effettomiti,
      effettopf: effettopf
    });
  }
  addeffettospec (IDoggetto: number, IDspecial:number, descrizione:string, effettosan:number, effettomiti:number, effettopf:number) {
    return this.http.post('https://www.roma-by-night.it/Castello/wsPHP/addeffettospec.php' , {
      IDoggetto: IDoggetto,
      IDspecial: IDspecial,
      descrizione: descrizione,
      effettosan: effettosan,
      effettomiti: effettomiti,
      effettopf: effettopf
    });
  }
  addeffettobp (IDoggetto: number, IDbp:number, descrizione:string, effettosan:number, effettomiti:number, effettopf:number) {
    return this.http.post('https://www.roma-by-night.it/Castello/wsPHP/addeffettobp.php' , {
      IDoggetto: IDoggetto,
      IDbp: IDbp,
      descrizione: descrizione,
      effettosan: effettosan,
      effettomiti: effettomiti,
      effettopf: effettopf
    });
  }

  addbase (nome:string, descrizione:string, basesan:number, basemiti:number, basepf:number, tipo:string) {
    return this.http.post('https://www.roma-by-night.it/Castello/wsPHP/addbase.php' , {
      nome: nome,
      descrizione: descrizione,
      basesan: basesan,
      basemiti: basemiti,
      basepf: basepf,
      tipo: tipo
    });
  }

  addbasemagie (nome:string, descrizione:string, minmiti:number, basesan:number, basemiti:number, basepf:number) {
    return this.http.post('https://www.roma-by-night.it/Castello/wsPHP/addbasemagie.php' , {
      nome: nome,
      descrizione: descrizione,
      minmiti: minmiti,
      basesan: basesan,
      basemiti: basemiti,
      basepf: basepf
    });
  }


  changebase (IDoggetto: number, nome:string, descrizione:string, basesan:number, basemiti:number,  basepf:number,
    flagdomanda: boolean, domanda: string, r1: string, r2: string, rispsan: number, rispmiti: number, risppf: number,
    flagpassword: boolean, richiesta: string, password: string, passwdok: string
  ) {
    return this.http.post('https://www.roma-by-night.it/Castello/wsPHP/changebase.php' , {
      IDoggetto: IDoggetto,
      nome: nome,
      descrizione: descrizione,
      basesan: basesan,
      basemiti: basemiti,
      basepf: basepf,
      flagdomanda: flagdomanda,
      domanda: domanda,
      r1: r1,
      r2: r2,
      rispsan: rispsan,
      rispmiti: rispmiti,
      risppf: risppf,
      flagpassword: flagpassword,
      richiesta: richiesta,
      password: password,
      passwdok: passwdok
    });
  }


  addpair (IDoggetto1: number, IDoggetto2:number, descrizione:string, effettosan:number, effettomiti:number, effettopf:number) {
    return this.http.post('https://www.roma-by-night.it/Castello/wsPHP/addpair.php' , {
      IDoggetto1: IDoggetto1,
      IDoggetto2: IDoggetto2,
      descrizione: descrizione,
      effettosan: effettosan,
      effettomiti: effettomiti,
      effettopf: effettopf
    });
  }

  getprofessionieff (id: number) {
    return this.http.get<ProfessioneEffettoOption[]>('https://www.roma-by-night.it/Castello/wsPHP/getprofessionieff.php?id=' + id );
  }
  getspecialeff (id: number) {
    return this.http.get<SpecialEffettoOption[]>('https://www.roma-by-night.it/Castello/wsPHP/getspecialeff.php?id=' + id );
  }
  getbpeff (id: number) {
    return this.http.get<BpEffettoOption[]>('https://www.roma-by-night.it/Castello/wsPHP/getbpeff.php?id=' + id );
  }

  getoggettipair (id: number) {
    return this.http.get<OggettoPairOption[]>('https://www.roma-by-night.it/Castello/wsPHP/getoggettipair.php?id=' + id );
  }

  getgruppioggetti() {
    return this.http.post<GruppiOggettiResponse>(
      'https://www.roma-by-night.it/Castello/wsPHP/gruppi_oggetti.php',
      { azione: 'lista' }
    );
  }

  managegruppioggetti(request: GruppiOggettiRequest) {
    return this.http.post<GruppiOggettiResponse>(
      'https://www.roma-by-night.it/Castello/wsPHP/gruppi_oggetti.php',
      request
    );
  }

  listscan () {
    return this.http.get<ListscanResponse>('https://www.roma-by-night.it/Castello/wsPHP/listscan.php' );
  }

  cleanscan () {
    return this.http.get<unknown>('https://www.roma-by-night.it/Castello/wsPHP/cleanscan.php' );
  }
}
