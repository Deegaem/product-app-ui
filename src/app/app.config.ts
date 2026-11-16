import * as core from '@angular/core';
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAuth0, authHttpInterceptorFn } from '@auth0/auth0-angular';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    (core as any).provideBrowserGlobalErrorListeners?.() || [], // Conditional for Angular v19
    provideRouter(routes),
    provideHttpClient(withInterceptors([authHttpInterceptorFn])),
    provideAuth0({
      domain: "dev-nqemxynrkqrqikki.us.auth0.com",
      clientId: "HZFXs5CuWfAfTWZ4qF2givF42CpWQEiK",
      authorizationParams: {
        redirect_uri: window.location.origin,
        audience: 'https://www.product-app.ch/',
      },
      httpInterceptor: {
        allowedList: [
          {
            uri: 'https://www.product-app.ch/*',
            tokenOptions: {
              authorizationParams: {
                audience: 'https://www.product-app.ch/',
              }
            }
          }
        ]
      }
    }),
  ]
};
