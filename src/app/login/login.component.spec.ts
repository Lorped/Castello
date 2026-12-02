import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginComponent } from './login.component';
import { AuthenticationService } from '../services/authentication.service';
import { Router } from '@angular/router';
import { of } from 'rxjs';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('starts a user session after successful login', () => {
    const authenticationService = TestBed.inject(AuthenticationService);
    vi.spyOn(authenticationService, 'login').mockReturnValue(of([{ IDutente: 42 }]));
    vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    component.loginFormGroup.setValue({ email: 'user@example.com', password: 'password' });

    component.doLogin();

    expect(sessionStorage.getItem('CastelloUser')).toBe('42');
    expect(authenticationService.isLoggedIn()).toBe(true);
    authenticationService.logout();
  });
});
