import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then(m => m.About)
  },
  {
    path: 'valor',
    loadComponent: () => import('./pages/valor/valor').then(m => m.Valor)
  },
  {
    path: 'equipos',
    loadComponent: () => import('./pages/equipos/equipos').then(m => m.Equipos)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
