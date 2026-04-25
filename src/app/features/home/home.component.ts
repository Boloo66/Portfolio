// home.component.ts
// Hero landing page with a typewriter effect for role titles.

import {
  Component,
  OnInit,
  OnDestroy,
  ElementRef,
  AfterViewInit,
  signal,
} from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.scss",
})
export class HomeComponent implements OnInit, OnDestroy, AfterViewInit {
  // ── Typewriter state ─────────────────────────────────────────────────────
  private roles = [
    "Full Stack Developer",
    "Backend Engineer",
    "Angular Expert",
    "Devops Engineer",
    "Problem Solver",
    "React Developer",
  ];
  private roleIdx = 0;
  private charIdx = 0;
  private deleting = false;
  private timerId: ReturnType<typeof setTimeout> | null = null;

  displayedRole = signal("");
  showCursor = signal(true);

  // ── Stats ────────────────────────────────────────────────────────────────
  stats = [
    { value: "3+", label: "Years of Experience" },
    { value: "40+", label: "Projects Completed" },
    { value: "25+", label: "Happy Clients" },
    { value: "99%", label: "Client Satisfaction" },
  ];

  // ── Tech pills ───────────────────────────────────────────────────────────
  techStack = [
    "Angular",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "Django",
  ];

  ngOnInit(): void {
    this.typeNext();
  }

  ngAfterViewInit(): void {
    // Trigger scroll-reveal animations (IntersectionObserver)
    this.initReveal();
  }

  ngOnDestroy(): void {
    if (this.timerId) clearTimeout(this.timerId);
  }

  // ── Typewriter engine ────────────────────────────────────────────────────
  private typeNext(): void {
    const current = this.roles[this.roleIdx];

    if (!this.deleting) {
      this.charIdx++;
      this.displayedRole.set(current.slice(0, this.charIdx));

      if (this.charIdx === current.length) {
        // Pause at full word, then start deleting
        this.deleting = true;
        this.timerId = setTimeout(() => this.typeNext(), 1800);
        return;
      }
    } else {
      this.charIdx--;
      this.displayedRole.set(current.slice(0, this.charIdx));

      if (this.charIdx === 0) {
        this.deleting = false;
        this.roleIdx = (this.roleIdx + 1) % this.roles.length;
      }
    }

    const speed = this.deleting ? 60 : 100;
    this.timerId = setTimeout(() => this.typeNext(), speed);
  }

  // ── IntersectionObserver for reveal animations ───────────────────────────
  private initReveal(): void {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle("visible", e.isIntersecting),
        ),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }
}
