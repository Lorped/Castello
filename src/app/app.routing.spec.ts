import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { APP_ROUTES } from './app.routing';
import { LoginmasterComponent } from './loginmaster/loginmaster.component';
import { MasterComponent } from './master/master.component';
import { OggettochangeComponent } from './oggettochange/oggettochange.component';
import { PrestampaComponent } from './prestampa/prestampa.component';
import { AuthenticationService } from './services/authentication.service';
import { OggettiService } from './services/oggetti.service';

describe('lazy routes', () => {
  it('navigates to login, master, preprint and object details', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(APP_ROUTES)] });
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/loginmaster', LoginmasterComponent);
    await harness.navigateByUrl('/master', MasterComponent);
    await harness.navigateByUrl('/prestampa', PrestampaComponent);
    await harness.navigateByUrl('/oggetto/12', OggettochangeComponent);
  });

  it('redirects to master login when group management has no authenticated session', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(APP_ROUTES)] });
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/gruppioggetti', LoginmasterComponent);

    expect(TestBed.inject(Router).url).toBe('/loginmaster');
  });

  it('allows an authenticated non-master user to open group management', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(APP_ROUTES),
        provideHttpClient(),
        provideHttpClientTesting(),
        OggettiService,
      ],
    });
    TestBed.inject(AuthenticationService).startSession('user', 42);
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/gruppioggetti');

    expect(TestBed.inject(Router).url).toBe('/gruppioggetti');
    const http = TestBed.inject(HttpTestingController);
    http.expectOne(request => request.url.includes('getoggetti.php')).flush([]);
    http.expectOne(request => request.url.endsWith('gruppi_oggetti.php'))
      .flush({ ok: true, gruppi: [] });
    await harness.fixture.whenStable();
    http.verify();
  });
});
