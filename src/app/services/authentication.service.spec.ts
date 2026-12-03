import { TestBed, inject } from '@angular/core/testing';

import { AuthenticationService } from './authentication.service';

describe('AuthenticationService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthenticationService]
    });
  });

  it('should be created', inject([AuthenticationService], (service: AuthenticationService) => {
    expect(service).toBeTruthy();
  }));

  it('marks only master sessions as authorized for group management', () => {
    const service = TestBed.inject(AuthenticationService);

    service.startSession('user', 42);
    expect(service.isMasterLoggedIn()).toBe(false);

    service.startSession('master', 7);
    expect(service.isMasterLoggedIn()).toBe(true);

    service.logout();
    expect(service.isMasterLoggedIn()).toBe(false);
  });
});
