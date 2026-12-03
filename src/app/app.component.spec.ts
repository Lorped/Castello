import { Component, OnInit, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MatDrawer } from '@angular/material/sidenav';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { AuthenticationService } from './services/authentication.service';

@Component({ template: '<p>Pagina di prova</p>' })
class TestPage {}

@Component({ template: '<p>Login</p>' })
class TestLoginPage implements OnInit {
  private readonly authenticationService = inject(AuthenticationService);

  ngOnInit() {
    this.authenticationService.logout();
  }
}

describe('AppComponent', () => {
  beforeEach(async () => {
    sessionStorage.removeItem('CastelloUser');
    sessionStorage.removeItem('CastelloMaster');
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([
          { path: 'stat', component: TestPage },
          { path: 'listscan', component: TestPage },
          { path: 'loginmaster', component: TestLoginPage },
        ]),
      ],
    }).compileComponents();
  });

  afterEach(() => {
    sessionStorage.removeItem('CastelloUser');
    sessionStorage.removeItem('CastelloMaster');
  });
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });
  it('should expose the Castello title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app.title).toEqual('Il Castello della Follia');
  });
  it('should render the application layout', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.debugElement.nativeElement;
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
  });

  it('shows the Custode links and keeps navigation available across pages', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    const authenticationService = TestBed.inject(AuthenticationService);
    authenticationService.startSession('master', 1);
    await router.navigateByUrl('/stat');
    fixture.detectChanges();

    const root: HTMLElement = fixture.nativeElement;
    const toggle = root.querySelector<HTMLButtonElement>('button[aria-controls="navigation-menu"]');
    const drawer = fixture.debugElement.query(By.directive(MatDrawer)).componentInstance as MatDrawer;
    expect(toggle).not.toBeNull();
    expect(toggle?.getAttribute('aria-expanded')).toBe('false');

    toggle?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(drawer.opened).toBe(true);
    expect(toggle?.getAttribute('aria-expanded')).toBe('true');

    const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('nav a'));
    expect(links.map(link => [link.textContent?.trim(), link.getAttribute('href')])).toEqual([
      ['Statistiche Iscritti', '/stat'],
      ['Lista Personaggi', '/personaggilist'],
      ['Gestione Oggetti', '/oggettilist'],
      ['Gruppi di oggetti', '/gruppioggetti'],
      ['Gestione Magie', '/magielist'],
      ['Oggetti Analizzati', '/listscan'],
      ['Logout', '/loginmaster'],
    ]);

    root.querySelector<HTMLAnchorElement>('a[href="/listscan"]')?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/listscan');
    expect(drawer.opened).toBe(false);
    expect(toggle?.getAttribute('aria-expanded')).toBe('false');
    expect(root.querySelector('router-outlet')).toBeTruthy();

    root.querySelector<HTMLAnchorElement>('a[href="/loginmaster"]')?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/loginmaster');
    expect(root.querySelector('nav a')?.textContent?.trim()).toBe('Home');
    expect(sessionStorage.getItem('CastelloMaster')).toBeNull();
  });

  it('updates the menu when a session starts and ends', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const authenticationService = TestBed.inject(AuthenticationService);
    const root: HTMLElement = fixture.nativeElement;
    const links = () => Array.from(root.querySelectorAll<HTMLAnchorElement>('nav a'))
      .map(link => [link.textContent?.trim(), link.getAttribute('href')]);

    fixture.detectChanges();
    expect(links()).toEqual([['Home', '/loginmaster']]);

    authenticationService.startSession('user', 42);
    fixture.detectChanges();
    expect(links().map(([label]) => label)).toEqual([
      'Statistiche Iscritti', 'Lista Personaggi', 'Gestione Oggetti',
      'Gruppi di oggetti', 'Gestione Magie', 'Oggetti Analizzati', 'Logout',
    ]);
    expect(root.querySelector('a[href="/gruppioggetti"]')).not.toBeNull();

    authenticationService.logout();
    fixture.detectChanges();
    expect(links()).toEqual([['Home', '/loginmaster']]);
  });

  it.each(['CastelloUser', 'CastelloMaster'])('restores a menu session from %s', key => {
    sessionStorage.setItem(key, '1');
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelector('nav a')?.textContent?.trim()).toBe('Statistiche Iscritti');
    expect(root.querySelector('a[href="/gruppioggetti"]')).not.toBeNull();
    TestBed.inject(AuthenticationService).logout();
  });
});
