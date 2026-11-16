// auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if the user is authenticated (e.g., valid token or active session)
  if (authService.isAuthenticated$) {
    return true;
  }

  // Redirect to the login page if not authenticated
  return router.createUrlTree(['/login']);
};
