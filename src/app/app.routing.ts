import { Routes, CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthenticationService } from './services/authentication.service';

const loggedInGuard: CanActivateFn = () => {
    const authenticationService = inject(AuthenticationService);
    return authenticationService.isLoggedIn() || inject(Router).createUrlTree(['/loginmaster']);
};

export const APP_ROUTES: Routes = [
    { path: '', redirectTo: 'loginmaster', pathMatch: 'full' },
    { path: 'register', loadComponent: () => import('./register/register.component').then(m => m.RegisterComponent) },
    { path: 'login', loadComponent: () => import('./login/login.component').then(m => m.LoginComponent) },
    { path: 'loginmaster', loadComponent: () => import('./loginmaster/loginmaster.component').then(m => m.LoginmasterComponent) },
    { path: 'main', loadComponent: () => import('./main/main.component').then(m => m.MainComponent) },
    { path: 'master', loadComponent: () => import('./master/master.component').then(m => m.MasterComponent) },
    { path: 'stat', loadComponent: () => import('./stat/stat.component').then(m => m.StatComponent) },
    { path: 'oggettilist', loadComponent: () => import('./oggettilist/oggettilist.component').then(m => m.OggettilistComponent) },
    { path: 'gruppioggetti', canActivate: [loggedInGuard], loadComponent: () => import('./gruppioggetti/gruppioggetti.component').then(m => m.GruppiOggettiComponent) },
    { path: 'prestampa', loadComponent: () => import('./prestampa/prestampa.component').then(m => m.PrestampaComponent) },
    { path: 'oggetto/:id', loadComponent: () => import('./oggettochange/oggettochange.component').then(m => m.OggettochangeComponent) },
    { path: 'personaggilist', loadComponent: () => import('./personaggilist/personaggilist.component').then(m => m.PersonaggilistComponent) },
    { path: 'listscan', loadComponent: () => import('./listscan/listscan.component').then(m => m.ListscanComponent) },
    { path: 'magielist', loadComponent: () => import('./magielist/magielist.component').then(m => m.MagielistComponent) },
    { path: 'personaggio/:id', loadComponent: () => import('./personaggio/personaggio.component').then(m => m.PersonaggioComponent) },
    { path: '**', redirectTo: 'loginmaster' }
];
