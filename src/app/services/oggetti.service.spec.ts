import { TestBed, inject } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';

import { OggettiService } from './oggetti.service';

describe('OggettiService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OggettiService]
    });
  });

  it('should be created', inject([OggettiService], (service: OggettiService) => {
    expect(service).toBeTruthy();
  }));

  it('requests the lightweight list for printing', () => {
    const service = TestBed.inject(OggettiService);
    const http = TestBed.inject(HttpTestingController);
    const result = vi.fn();
    service.listoggettiPrestampa().subscribe(result);

    const request = http.expectOne('https://www.roma-by-night.it/Castello/wsPHP/getoggetti.php?view=prestampa');
    expect(request.request.method).toBe('GET');
    request.flush([{ IDoggetto: '1', nome: 'Chiave' }]);
    expect(result).toHaveBeenCalledWith([{ IDoggetto: '1', nome: 'Chiave' }]);
    http.verify();
  });
});
