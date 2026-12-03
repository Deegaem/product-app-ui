import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { of } from 'rxjs';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Swal from 'sweetalert2';
import { authGuard } from './auth-guard';

describe('authGuard', () => {
  const mockRoute = {} as ActivatedRouteSnapshot;
  const mockState = {} as RouterStateSnapshot;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('should allow activation when user is authenticated', async () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthService,
          useValue: {
            isLoading$: of(false),
            isAuthenticated$: of(true),
          },
        },
      ],
    });

    const result = await TestBed.runInInjectionContext(() =>
      authGuard(mockRoute, mockState)
    );

    expect(result).toBe(true);
  });

  it('should block activation and show alert when user is not authenticated', async () => {
    const swalSpy = vi.spyOn(Swal, 'fire').mockResolvedValue({} as any);

    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthService,
          useValue: {
            isLoading$: of(false),
            isAuthenticated$: of(false),
          },
        },
      ],
    });

    const result = await TestBed.runInInjectionContext(() =>
      authGuard(mockRoute, mockState)
    );

    expect(swalSpy).toHaveBeenCalledOnce();
    expect(result).toBe(false);
  });
});
