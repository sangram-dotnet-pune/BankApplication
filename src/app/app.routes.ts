import { Routes } from '@angular/router';
import { Register } from './Auth/register/register';
import { Login } from './Auth/login/login';
import { DashBoard } from './BankTransactions/dash-board/dash-board';
import {  routeGuard } from './Auth/Guard/routeGuard';
export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  {
    path: '',
    canActivateChild: [routeGuard],
    children: [
      { path: 'DashBoard/:userId', component: DashBoard },
    ],
  },

  { path: '**', redirectTo: 'login' }
];

