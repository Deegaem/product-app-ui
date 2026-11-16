import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { filter, firstValueFrom, switchMap } from 'rxjs';
import Swal from 'sweetalert2'

export const authGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Wait for Auth0 to finish loading, then get the boolean value
  const isAuthenticated = await firstValueFrom(
    authService.isLoading$.pipe(
      filter((isLoading) => !isLoading),
      switchMap(() => authService.isAuthenticated$)
    )
  );

  if (isAuthenticated) {
    return true;
  } else {
    // Redirect to a custom login page or trigger Auth0 login
    Swal.fire({
      text: 'Please Login',
      confirmButtonText: 'ok'
    })
    return false;
  }
};

