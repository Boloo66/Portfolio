// footer.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  socialLinks = [
    { label: 'GitHub',   href: 'https://github.com',   icon: 'github'   },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { label: 'Twitter',  href: 'https://twitter.com',  icon: 'twitter'  },
    { label: 'Dribbble', href: 'https://dribbble.com', icon: 'dribbble' },
  ];

  footerLinks = [
    { label: 'Home',     route: '/home'     },
    { label: 'About',    route: '/about'    },
    { label: 'Projects', route: '/projects' },
    { label: 'Services', route: '/services' },
    { label: 'Contact',  route: '/contact'  },
  ];
}
