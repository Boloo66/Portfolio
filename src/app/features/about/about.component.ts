// about.component.ts
import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Skill {
  name: string;
  level: number; // 0–100
  color: string;
}

interface TimelineItem {
  year: string;
  title: string;
  company: string;
  description: string;
  type: 'work' | 'education';
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements AfterViewInit {

  skills: Skill[] = [
    { name: 'Angular / TypeScript', level: 92, color: '#3b82f6' },
    { name: 'Node.js / Express',    level: 85, color: '#06d6a0' },
    { name: 'PostgreSQL / MongoDB', level: 78, color: '#f59e0b' },
    { name: 'UI/UX Design (Figma)', level: 80, color: '#ec4899' },
    { name: 'Docker / DevOps',      level: 70, color: '#8b5cf6' },
    { name: 'REST & GraphQL APIs',  level: 88, color: '#06b6d4' },
  ];

  timeline: TimelineItem[] = [
    {
      year: '2024 – Present',
      title: 'Senior Frontend Engineer',
      company: 'TechCorp Inc.',
      description: 'Leading the Angular migration from AngularJS, establishing component library standards, and mentoring a team of 5 junior developers.',
      type: 'work',
    },
    {
      year: '2022 – 2024',
      title: 'Full Stack Developer',
      company: 'StartUp Hub',
      description: 'Built and shipped 3 SaaS products end-to-end using Angular, Node.js and PostgreSQL. Reduced load times by 60% through SSR and lazy-loading strategies.',
      type: 'work',
    },
    {
      year: '2021 – 2022',
      title: 'Junior Web Developer',
      company: 'Digital Agency Co.',
      description: 'Developed responsive marketing sites and web apps for 10+ clients across e-commerce, healthcare, and fintech sectors.',
      type: 'work',
    },
    {
      year: '2017 – 2021',
      title: 'B.Sc. Computer Science',
      company: 'University of Lagos',
      description: 'Graduated with First Class Honours. Specialised in software engineering and human-computer interaction.',
      type: 'education',
    },
  ];

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    // Animate skill bars when they enter the viewport
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const bar = e.target as HTMLElement;
            bar.style.width = bar.dataset['level'] + '%';
          }
        });
      },
      { threshold: 0.3 }
    );
    document.querySelectorAll('.skill-bar__fill').forEach((el) => barObserver.observe(el));
  }
}
