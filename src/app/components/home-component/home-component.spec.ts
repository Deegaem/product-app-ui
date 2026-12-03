import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { BehaviorSubject } from 'rxjs';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { HomeComponent } from './home-component';

describe('HomeComponent', () => {
  let isAuthenticated$: BehaviorSubject<boolean>;
  let loginSpy: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    isAuthenticated$ = new BehaviorSubject<boolean>(false);
    loginSpy = vi.fn();

    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            isAuthenticated$,
            loginWithPopup: loginSpy,
          },
        },
      ],
    }).compileComponents();
  });

  it('should call loginWithPopup when clicking Log In to Get Started', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.textContent).toContain('Log In to Get Started');

    button.click();
    expect(loginSpy).toHaveBeenCalledOnce();
  });

  it('should render View Product List link when authenticated', () => {
    isAuthenticated$.next(true);
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector('a[href="/products"]') as HTMLAnchorElement;
    expect(link).toBeTruthy();
    expect(link.textContent).toContain('View Product List');
  });
});

