import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Transición suave entre páginas
      withViewTransitions({ skipInitialTransition: true }),
      // Cada página abre desde arriba
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    ),
  ],
};
