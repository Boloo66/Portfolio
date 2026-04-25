// navbar.component.ts
// Sticky top navigation bar with active link highlighting and mobile menu.

import { Component, HostListener, signal, computed } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { NgClass } from "@angular/common";
import { AboutComponent } from "../../features/about/about.component";

interface NavLink {
  label: string;
  route: string;
}

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass, AboutComponent],
  templateUrl: "./navbar.component.html",
  styleUrl: "./navbar.component.scss",
})
export class NavbarComponent {
  // nav links definition (single source of truth)
  navLinks: NavLink[] = [
    { label: "Home", route: "/home" },
    { label: "About", route: "/about" },
    { label: "Projects", route: "/projects" },
    { label: "Services", route: "/services" },
    { label: "Contact", route: "/contact" },
  ];

  // Reactive signals (Angular 17+ reactivity primitive)
  scrolled = signal(false);
  menuOpen = signal(false);

  // Derived signal: add shadow when scrolled past 60px
  navClasses = computed(() => ({
    "navbar--scrolled": this.scrolled(),
    "navbar--menu-open": this.menuOpen(),
  }));

  @HostListener("window:scroll")
  onScroll(): void {
    this.scrolled.set(window.scrollY > 60);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
