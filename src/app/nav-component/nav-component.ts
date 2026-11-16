import { Component, inject } from '@angular/core';
import { AsyncPipe, DOCUMENT } from '@angular/common';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-nav-component',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './nav-component.html'
})
export class NavComponent {
  auth = inject(AuthService);
  private document = inject(DOCUMENT);

  login(): void {
    //this.auth.loginWithRedirect();
    this.auth.loginWithPopup();
  }

  logout(): void {
    this.auth.logout({
      logoutParams: {
        returnTo: this.document.location.origin
      }
    });
  }
}

