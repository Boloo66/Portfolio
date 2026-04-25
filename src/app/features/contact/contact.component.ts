// contact.component.ts
import { Component, signal, AfterViewInit } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { NgClass } from "@angular/common";

interface ContactInfo {
  icon: string;
  label: string;
  value: string;
  href?: string;
}

type SendStatus = "idle" | "sending" | "success" | "error";

@Component({
  selector: "app-contact",
  standalone: true,
  imports: [FormsModule, NgClass],
  templateUrl: "./contact.component.html",
  styleUrl: "./contact.component.scss",
})
export class ContactComponent implements AfterViewInit {
  contactInfo: ContactInfo[] = [
    {
      icon: "✉️",
      label: "Email",
      value: "oguntadeemmanuel66@gmail.com",
      href: "mailto:oguntadeemmanuel6@gmail.com",
    },
    {
      icon: "📍",
      label: "Location",
      value: "Lagos, Nigeria",
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "/in/emmanuel-oguntade/",
      href: "https://www.linkedin.com/in/emmanuel-oguntade/",
    },
    {
      icon: "🐙",
      label: "GitHub",
      value: "github.com/boloo66",
      href: "https://github.com/boloo66",
    },
  ];

  // Form model
  formData = {
    name: "",
    email: "",
    subject: "",
    message: "",
  };

  sendStatus = signal<SendStatus>("idle");

  /**
   * Simulate a form submission (replace with a real API call or EmailJS).
   * In a real app you'd inject HttpClient and POST to your endpoint.
   */
  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    this.sendStatus.set("sending");

    // Simulated async delay — swap this with your real API call
    setTimeout(() => {
      // 90% chance of success for demo purposes
      if (Math.random() > 0.1) {
        this.sendStatus.set("success");
        form.resetForm();
        this.formData = { name: "", email: "", subject: "", message: "" };
      } else {
        this.sendStatus.set("error");
      }
    }, 2000);
  }

  resetStatus(): void {
    this.sendStatus.set("idle");
  }

  ngAfterViewInit(): void {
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
