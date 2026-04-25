// projects.component.ts
import { Component, signal, computed, AfterViewInit } from '@angular/core';
import { NgClass, TitleCasePipe } from '@angular/common';

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  category: 'all' | 'web' | 'mobile' | 'design';
  gradient: string;
  icon: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgClass, TitleCasePipe],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements AfterViewInit {

  filters = ['all', 'web', 'mobile', 'design'] as const;
  activeFilter = signal<string>('all');

  projects: Project[] = [
    {
      id: 1,
      title: 'FinTrack Dashboard',
      description: 'Real-time financial analytics dashboard built with Angular 19 and WebSockets. Features live stock data, portfolio tracking, and AI-powered insights.',
      tags: ['Angular', 'Node.js', 'WebSockets', 'D3.js'],
      category: 'web',
      gradient: 'linear-gradient(135deg, #3b82f6, #06d6a0)',
      icon: '📊',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: true,
    },
    {
      id: 2,
      title: 'ShopSmart E-Commerce',
      description: 'Full-stack e-commerce platform with Angular SSR, Stripe payments, and a custom CMS. Handles 10k+ monthly transactions.',
      tags: ['Angular', 'NestJS', 'PostgreSQL', 'Stripe'],
      category: 'web',
      gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
      icon: '🛒',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: true,
    },
    {
      id: 3,
      title: 'MindSpace — Mental Health App',
      description: 'Mobile-first wellness app with mood tracking, guided breathing exercises, and therapist booking. 4.8★ rating on app stores.',
      tags: ['Ionic', 'Angular', 'Firebase', 'UX'],
      category: 'mobile',
      gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
      icon: '🧘',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
    },
    {
      id: 4,
      title: 'DevCollab — Team Platform',
      description: 'Real-time collaborative coding environment with shared terminals, video chat, and GitHub integration for remote engineering teams.',
      tags: ['Angular', 'Socket.io', 'WebRTC', 'Redis'],
      category: 'web',
      gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
      icon: '👥',
      githubUrl: 'https://github.com',
    },
    {
      id: 5,
      title: 'Luxe Hotel Booking UI',
      description: 'High-fidelity Figma design system and Angular component library for a 5-star hotel chain across 12 countries.',
      tags: ['Figma', 'Angular', 'SCSS', 'Design System'],
      category: 'design',
      gradient: 'linear-gradient(135deg, #f59e0b, #84cc16)',
      icon: '🏨',
      liveUrl: 'https://example.com',
    },
    {
      id: 6,
      title: 'Lagos Food Delivery',
      description: 'Food delivery PWA serving 50+ restaurants in Lagos with real-time order tracking, push notifications, and offline support.',
      tags: ['Angular PWA', 'Node.js', 'MongoDB', 'Maps API'],
      category: 'mobile',
      gradient: 'linear-gradient(135deg, #ef4444, #f97316)',
      icon: '🍔',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
    },
  ];

  filteredProjects = computed(() => {
    const f = this.activeFilter();
    return f === 'all' ? this.projects : this.projects.filter((p) => p.category === f);
  });

  setFilter(filter: string): void {
    this.activeFilter.set(filter);
  }

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }
}
