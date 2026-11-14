import * as core from '@angular/core';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAuth0 } from '@auth0/auth0-angular';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    (core as any).provideBrowserGlobalErrorListeners?.() || [], // Conditional for Angular v19
    provideRouter(routes),
    provideAuth0({
      domain: "dev-nqemxynrkqrqikki.us.auth0.com",
      clientId: "HZFXs5CuWfAfTWZ4qF2givF42CpWQEiK",
      authorizationParams: {
        redirect_uri: window.location.origin,
      },
    }),
  ]
};
