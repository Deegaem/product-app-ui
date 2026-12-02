import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { filter, firstValueFrom, switchMap } from 'rxjs';
import Swal from 'sweetalert2';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);

  const isAuthenticated = await firstValueFrom(
    authService.isLoading$.pipe(
      filter((isLoading) => !isLoading),
      switchMap(() => authService.isAuthenticated$)
    )
  );

  if (isAuthenticated) {
    return true;
  }

  await Swal.fire({
    icon: 'info',
    title: 'Authentication Required',
    text: 'Please log in to view this page.',
    confirmButtonText: 'OK',
  });

  return false;
};

