// app.component.ts — Root Component
// This is the shell of the entire application.
// It holds the navbar, the router outlet (where pages render), and the footer.

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent }     from './shared/navbar/navbar.component';
import { FooterComponent }     from './shared/footer/footer.component';
import { ScrollToTopComponent } from './shared/components/scroll-to-top/scroll-to-top.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    ScrollToTopComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}
