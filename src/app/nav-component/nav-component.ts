import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, DOCUMENT } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-nav-component',
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './nav-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavComponent {
  readonly auth = inject(AuthService);
  private readonly document = inject(DOCUMENT);

  login(): void {
    this.auth.loginWithPopup();
  }

  logout(): void {
    this.auth.logout({
      logoutParams: {
        returnTo: this.document.location.origin,
      },
    });
  }
}

