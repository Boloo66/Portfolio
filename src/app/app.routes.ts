// app.routes.ts — Application Routing Table
// Uses lazy loading for each page feature (better performance).

import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "home",
    pathMatch: "full",
  },
  {
    path: "home",
    loadComponent: () =>
      import("./features/home/home.component").then((m) => m.HomeComponent),
    title: "Emmanuel Bolu | Developer",
  },
  {
    path: "about",
    loadComponent: () =>
      import("./features/about/about.component").then((m) => m.AboutComponent),
    title: "About | Emmanuel Bolu",
  },
  {
    path: "projects",
    loadComponent: () =>
      import("./features/projects/projects.component").then(
        (m) => m.ProjectsComponent,
      ),
    title: "Projects | Emmanuel Bolu",
  },
  {
    path: "services",
    loadComponent: () =>
      import("./features/services/services.component").then(
        (m) => m.ServicesComponent,
      ),
    title: "Services | Emmanuel Bolu",
  },
  {
    path: "contact",
    loadComponent: () =>
      import("./features/contact/contact.component").then(
        (m) => m.ContactComponent,
      ),
    title: "Contact | Emmanuel Bolu",
  },
  {
    // Wildcard — redirect unknown routes to home
    path: "**",
    redirectTo: "home",
  },
];
