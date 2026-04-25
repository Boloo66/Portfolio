// services.component.ts
import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
  accent: string;
}

interface Pricing {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent implements AfterViewInit {

  services: Service[] = [
    {
      icon: '🖥️',
      title: 'Web Development',
      description: 'End-to-end web applications built with Angular 19, Node.js, and modern cloud infrastructure. From MVPs to enterprise-scale platforms.',
      features: ['Angular / React SPAs', 'REST & GraphQL APIs', 'SSR & Performance', 'CI/CD Pipelines'],
      accent: '#3b82f6',
    },
    {
      icon: '📱',
      title: 'Mobile Apps',
      description: 'Cross-platform mobile applications using Ionic and Angular. One codebase, native-quality experience on iOS and Android.',
      features: ['Ionic + Angular', 'PWA Development', 'Offline Support', 'App Store Deployment'],
      accent: '#8b5cf6',
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Research-driven design that converts. I take your users from confused to delighted with intuitive interfaces backed by usability principles.',
      features: ['Figma Prototyping', 'Design Systems', 'User Research', 'Accessibility Audits'],
      accent: '#ec4899',
    },
    {
      icon: '⚡',
      title: 'Performance Audits',
      description: 'Is your app painfully slow? I diagnose and fix bottlenecks — Core Web Vitals, bundle size, rendering strategies — delivering measurable gains.',
      features: ['Core Web Vitals', 'Bundle Analysis', 'Lazy Loading', 'Server-Side Rendering'],
      accent: '#f59e0b',
    },
    {
      icon: '🔒',
      title: 'Security Review',
      description: 'Frontend security is often an afterthought. I audit your Angular apps for XSS, CSRF, CSP headers, and dependency vulnerabilities.',
      features: ['XSS Prevention', 'Auth Best Practices', 'Dependency Audits', 'OWASP Guidelines'],
      accent: '#06d6a0',
    },
    {
      icon: '🎓',
      title: 'Mentoring & Training',
      description: 'Private mentoring sessions or team workshops for companies adopting Angular. I teach best practices, architecture patterns, and clean code principles.',
      features: ['1-on-1 Mentoring', 'Team Workshops', 'Code Reviews', 'Architecture Planning'],
      accent: '#06b6d4',
    },
  ];

  pricingPlans: Pricing[] = [
    {
      name: 'Starter',
      price: '$800',
      period: 'per project',
      description: 'Perfect for landing pages, portfolios, and small web apps.',
      features: [
        '5 pages / screens',
        'Responsive design',
        'Angular or HTML/CSS',
        '2 rounds of revisions',
        '7-day delivery',
      ],
      cta: 'Get Started',
    },
    {
      name: 'Professional',
      price: '$2,500',
      period: 'per project',
      description: 'Full-featured web apps with backend integration and design.',
      features: [
        'Unlimited pages',
        'Full stack development',
        'REST API + database',
        'Authentication & roles',
        'Unlimited revisions',
        '30-day support',
      ],
      popular: true,
      cta: 'Most Popular',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact for quote',
      description: 'Long-term partnership for complex systems and growing teams.',
      features: [
        'Architecture planning',
        'Dedicated availability',
        'Team mentoring',
        'SLA guarantees',
        'Priority support',
        'Retainer available',
      ],
      cta: 'Let\'s Talk',
    },
  ];

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }
}
