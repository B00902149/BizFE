// main.ts — FINAL WORKING VERSION
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAuth0 } from '@auth0/auth0-angular';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, {
  providers: [
    provideAuth0({
      domain: 'dev-1nnb3wzgdii3zsgw.us.auth0.com',
      clientId: 'ktUzsmlNEVykAbRp3Vp0zGrRQiALlZtd',
      authorizationParams: {
        redirect_uri: window.location.origin,
        audience: 'http://localhost:5000'   // ← THIS LINE WAS MISSING!
      },
      cacheLocation: 'localstorage',
      useRefreshTokens: true
    }),
    provideHttpClient(),
    ...appConfig.providers
  ]
}).catch(err => console.error(err));