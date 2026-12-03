import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { BehaviorSubject } from 'rxjs';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NavComponent } from './nav-component';

describe('NavComponent', () => {
  let isAuthenticated$: BehaviorSubject<boolean>;
  let authMock: {
    isAuthenticated$: BehaviorSubject<boolean>;
    loginWithPopup: ReturnType<typeof vi.fn>;
    logout: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    isAuthenticated$ = new BehaviorSubject<boolean>(false);
    authMock = {
      isAuthenticated$,
      loginWithPopup: vi.fn(),
      logout: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [NavComponent],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: authMock },
      ],
    }).compileComponents();
  });

  it('should display Log In button when unauthenticated and trigger loginWithPopup', () => {
    const fixture = TestBed.createComponent(NavComponent);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button.btn-primary') as HTMLButtonElement;
    expect(button.textContent?.trim()).toBe('Log In');

    button.click();
    expect(authMock.loginWithPopup).toHaveBeenCalledOnce();
  });

  it('should display Log Out button when authenticated and trigger logout', () => {
    isAuthenticated$.next(true);
    const fixture = TestBed.createComponent(NavComponent);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button.btn-outline-secondary') as HTMLButtonElement;
    expect(button.textContent?.trim()).toBe('Log Out');

    button.click();
    expect(authMock.logout).toHaveBeenCalledOnce();
  });
});
