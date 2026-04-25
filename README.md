# 🚀 Emmanuel Bolu — Angular 19 Portfolio

A production-grade, fully responsive developer portfolio built with **Angular 19** using standalone components, signals, lazy-loaded routes, and SCSS with a design-token system.

---

## ✨ Features

| Feature                   | Details                                                          |
| ------------------------- | ---------------------------------------------------------------- |
| **Angular 19 Standalone** | No `NgModule` — every component is standalone                    |
| **Signals**               | Reactive state with Angular's built-in `signal()` / `computed()` |
| **Lazy Routing**          | Each page is lazy-loaded via `loadComponent`                     |
| **View Transitions API**  | Smooth page transitions via `withViewTransitions()`              |
| **SCSS Design Tokens**    | Centralised `_variables.scss` + `_mixins.scss`                   |
| **Scroll Animations**     | IntersectionObserver-powered `.reveal` utility                   |
| **Typewriter Effect**     | Pure TypeScript, zero dependencies                               |
| **Filter Projects**       | Reactive filtering via `computed()` signal                       |
| **Contact Form**          | Angular `FormsModule` with validation & status states            |
| **Mobile Menu**           | Animated slide-down drawer                                       |
| **Scroll-to-Top**         | Floating button with smooth scroll                               |
| **Custom Scrollbar**      | Themed via CSS                                                   |
| **Accessible**            | Semantic HTML, ARIA labels, focus-visible rings                  |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── models/           # Shared TypeScript interfaces
│   │   └── scroll-reveal.service.ts
│   ├── features/
│   │   ├── home/             # Hero, stats, CTA strip
│   │   ├── about/            # Bio, skills, timeline
│   │   ├── projects/         # Filterable project grid
│   │   ├── services/         # Services + pricing cards
│   │   └── contact/          # Contact form + info panel
│   ├── shared/
│   │   ├── navbar/           # Sticky nav with mobile drawer
│   │   ├── footer/           # Footer with social links
│   │   └── components/
│   │       └── scroll-to-top/
│   ├── app.component.*       # Root shell (navbar + outlet + footer)
│   ├── app.config.ts         # provideRouter, provideAnimationsAsync
│   └── app.routes.ts         # Lazy-loaded route table
├── styles/
│   ├── _variables.scss       # Design tokens (colors, spacing, fonts)
│   ├── _mixins.scss          # Reusable SCSS mixins
│   └── styles.scss           # Global styles, resets, utilities
└── index.html
```

---

## 🛠️ Getting Started

### Prerequisites

- **Node.js** ≥ 18.19
- **npm** ≥ 9 (or pnpm / yarn)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm start
# → http://localhost:4200
```

### Build for production

```bash
npm run build
# Output in dist/portfolio/
```

---

## 🎨 Customisation Checklist

### 1. Personal info

- `src/index.html` — page `<title>`
- `src/app/features/home/home.component.ts` — `techStack`, `stats`
- `src/app/features/home/home.component.html` — name, bio, hero text
- `src/app/features/about/about.component.ts` — `skills`, `timeline`
- `src/app/features/projects/projects.component.ts` — `projects[]`
- `src/app/features/services/services.component.ts` — `services[]`, `pricingPlans[]`
- `src/app/features/contact/contact.component.ts` — `contactInfo[]`
- `src/app/shared/footer/footer.component.ts` — social links, location

### 2. Colours & fonts

Edit `src/styles/_variables.scss`:

```scss
$color-primary: #3b82f6; // change to your brand colour
$color-accent: #06d6a0; // secondary accent
$font-heading: "Syne", sans-serif;
$font-body: "DM Sans", sans-serif;
```

Then update the Google Fonts `<link>` in `index.html` if you change fonts.

### 3. Avatar / Photo

In `home.component.html`, replace the `.hero__avatar` block with:

```html
<img src="assets/images/avatar.jpg" alt="Emmanuel Bolu" class="hero__photo" />
```

Add corresponding SCSS for `.hero__photo` (border-radius, object-fit, etc.).

### 4. Connect the contact form

In `contact.component.ts`, replace the `setTimeout` simulation in `onSubmit()` with a real HTTP call:

```typescript
// Using Angular's HttpClient:
this.http.post("https://your-api.com/contact", this.formData).subscribe({
  next: () => this.sendStatus.set("success"),
  error: () => this.sendStatus.set("error"),
});

// Or EmailJS (no backend needed):
// https://www.emailjs.com/docs/sdk/installation/
```

---

## 🧩 Angular 19 Key Concepts Used

```typescript
// Signals — reactive primitives (no RxJS needed for simple state)
scrolled  = signal(false);
menuOpen  = signal(false);
navClasses = computed(() => ({ 'navbar--scrolled': this.scrolled() }));

// @for — new Angular control flow (replaces *ngFor)
@for (link of navLinks; track link.route) { ... }

// @if — replaces *ngIf
@if (sendStatus() === 'success') { ... }

// Lazy loading via loadComponent
{
  path: 'about',
  loadComponent: () =>
    import('./features/about/about.component').then(m => m.AboutComponent),
}
```

---

## 📦 Dependencies

| Package               | Version | Purpose                       |
| --------------------- | ------- | ----------------------------- |
| `@angular/core`       | ^19.0   | Framework                     |
| `@angular/router`     | ^19.0   | Routing with view transitions |
| `@angular/forms`      | ^19.0   | Reactive contact form         |
| `@angular/animations` | ^19.0   | Async animations              |
| `zone.js`             | ~0.15   | Change detection              |
| `sass`                | ^1.69   | SCSS compilation              |

**Zero UI dependencies** — no Bootstrap, no Tailwind, no Angular Material.  
Everything is hand-crafted SCSS.

---

## 📄 License

MIT — free to use, modify, and distribute.  
Attribution appreciated but not required.

---

> Built with ♥ using Angular 19 + SCSS
