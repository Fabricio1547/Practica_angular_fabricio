import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home'),
  },
  {
    path: 'stock',
    loadComponent: () => import('./pages/stock/stock'),
  },
  {
    path: 'stockReactivo',
    loadComponent: () => import('./pages/stockReactivo/stockReactivo'),
  },
  {
    path: '**',
    redirectTo: 'stock',
  },
];
