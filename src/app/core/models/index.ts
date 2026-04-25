// src/app/core/models/index.ts
// Shared TypeScript interfaces used across the app.

export interface NavLink {
  label: string;
  route: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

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

export interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
  accent: string;
}

export interface Stat {
  value: string;
  label: string;
}
