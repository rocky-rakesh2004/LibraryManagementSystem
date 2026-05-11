import { Routes } from '@angular/router';

import { Login } from './features/auth/pages/login/login';

import { Register } from './features/auth/pages/register/register';

import { BookList } from './features/books/pages/book-list/book-list';

import { AdminDashboard } from './features/admin/pages/admin-dashboard/admin-dashboard';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'books',
    pathMatch: 'full',
  },

  {
    path: 'login',
    component: Login,
  },

  {
    path: 'register',
    component: Register,
  },

  {
    path: 'books',
    component: BookList,
  },

  {
    path: 'admin',

    component: AdminDashboard,

    canActivate: [adminGuard],
  },
];
