import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(Auth);
  const router = inject(Router);

  // Check whether the user is logged in
  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  // Get the required role from route configuration
  const requiredRole = route.data['role'];

  // Get the currently logged-in user's role
  const userRole = authService.getUserRole();

  // Check role authorization
  if (requiredRole && userRole !== requiredRole) {
    return router.createUrlTree(['/unauthorized']);
  }

  // Allow access
  return true;
};