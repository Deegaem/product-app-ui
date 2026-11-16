import { Component, inject } from '@angular/core';
import { AsyncPipe, CommonModule, DOCUMENT } from '@angular/common';
import { AuthService } from '@auth0/auth0-angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav-component',
  standalone: true,
  imports: [CommonModule, RouterLink, AsyncPipe],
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

