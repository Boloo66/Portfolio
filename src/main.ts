// main.ts — Application Bootstrap
// This is the entry point for the Angular app.
// Angular 19 uses bootstrapApplication with standalone components.

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig }           from './app/app.config';
import { AppComponent }        from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
