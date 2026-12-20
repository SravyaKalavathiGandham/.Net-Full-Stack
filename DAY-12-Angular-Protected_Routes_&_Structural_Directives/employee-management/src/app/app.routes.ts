import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { EmployeeDashboard } from './pages/employee-dashboard/employee-dashboard';
import { EmployeeList } from './pages/employee-list/employee-list';
import { Unauthorized } from './pages/unauthorized/unauthorized';

import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  // Default route
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Public Login route
  {
    path: 'login',
    component: Login
  },

  // Admin Dashboard - Admin Only
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [authGuard],
    data: { role: 'ADMIN' }
  },

  // Employee List - Admin Only
  {
    path: 'admin/employees',
    component: EmployeeList,
    canActivate: [authGuard],
    data: { role: 'ADMIN' }
  },

  // Employee Dashboard - Employee Only
  {
    path: 'employee/dashboard',
    component: EmployeeDashboard,
    canActivate: [authGuard],
    data: { role: 'EMPLOYEE' }
  },

  // Public Unauthorized route
  {
    path: 'unauthorized',
    component: Unauthorized
  },

  // Invalid routes
  {
    path: '**',
    redirectTo: 'login'
  }

];