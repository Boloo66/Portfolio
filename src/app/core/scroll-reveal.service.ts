// scroll-reveal.service.ts
// Injectable service that attaches an IntersectionObserver to .reveal elements.
// Import and call initReveal() from any component's AfterViewInit.

import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollRevealService {
  private observer: IntersectionObserver | null = null;

  /**
   * Attach observer to all .reveal elements in the current document.
   * Safe to call multiple times — disconnects the previous observer first.
   */
  initReveal(threshold = 0.12): void {
    this.observer?.disconnect();

    this.observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle('visible', e.isIntersecting)
        ),
      { threshold }
    );

    document.querySelectorAll('.reveal').forEach((el) =>
      this.observer!.observe(el)
    );
  }

  /**
   * Detach observer. Call from ngOnDestroy if needed.
   */
  destroy(): void {
    this.observer?.disconnect();
    this.observer = null;
  }
}
