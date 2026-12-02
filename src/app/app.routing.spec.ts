import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { APP_ROUTES } from './app.routing';
import { LoginmasterComponent } from './loginmaster/loginmaster.component';
import { MasterComponent } from './master/master.component';
import { OggettochangeComponent } from './oggettochange/oggettochange.component';
import { PrestampaComponent } from './prestampa/prestampa.component';

describe('lazy routes', () => {
  it('navigates to login, master, preprint and object details', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(APP_ROUTES)] });
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/loginmaster', LoginmasterComponent);
    await harness.navigateByUrl('/master', MasterComponent);
    await harness.navigateByUrl('/prestampa', PrestampaComponent);
    await harness.navigateByUrl('/oggetto/12', OggettochangeComponent);
  });
});
