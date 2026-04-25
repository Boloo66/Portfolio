// app.config.ts — Global App Configuration
// Configures providers like routing and animations for the app.

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions, withInMemoryScrolling } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Zone.js change detection (coalesces event emissions for performance)
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Router with view transitions + scroll restoration
    provideRouter(
      routes,
      withViewTransitions(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top' })
    ),

    // Async animations (loads only when needed)
    provideAnimationsAsync(),
  ],
};
