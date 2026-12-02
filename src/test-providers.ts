import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MAT_DATE_LOCALE, MatNativeDateModule } from '@angular/material/core';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { Personaggio, Status } from './app/globals';
import {
  AuthenticationService,
  OggettiService,
  PersonaggioService,
  SchedaService,
  SignupService,
} from './app/services';

export default [
  provideRouter([]),
  provideHttpClient(),
  provideHttpClientTesting(),
  importProvidersFrom(MatNativeDateModule),
  { provide: MAT_DATE_LOCALE, useValue: 'it' },
  Status,
  Personaggio,
  AuthenticationService,
  OggettiService,
  PersonaggioService,
  SchedaService,
  SignupService,
];
