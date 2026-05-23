import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login')
      .then(m => m.Login),
    title: 'Iniciar Sesión - Streamify'
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register')
      .then(m => m.Register),
    title: 'Registrarse - Streamify'
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];