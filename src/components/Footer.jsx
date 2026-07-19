import { Dumbbell, MapPin, Phone, Mail, ChevronRight, Send } from 'lucide-react';

const socialIcons = [
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
        <path d="m10 15 5-3-5-3z"/>
      </svg>
    ),
  },
];

const footerLinks = {
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#trainers' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  services: [
    { label: 'Personal Training', href: '#features' },
    { label: 'Group Classes', href: '#features' },
    { label: 'Nutrition Coaching', href: '#' },
    { label: 'Corporate Wellness', href: '#' },
  ],
  support: [
    { label: 'Contact Us', href: '#contact' },
    { label: 'FAQ', href: '#' },
    { label: 'Member Portal', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[var(--color-surface)] border-t border-[var(--color-border)]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12 md:mb-16">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-3 mb-6" aria-label="MAX PRO GYM Home">
              <div className="w-10 h-10 rounded-lg bg-[var(--color-accent)] flex items-center justify-center">
                <Dumbbell size={20} className="text-[var(--color-bg)]" strokeWidth={2.5} />
              </div>
              <span className="font-heading text-xl tracking-[0.1em] uppercase">MAX PRO</span>
            </a>
            <p className="text-[var(--color-text-secondary)] text-base leading-relaxed max-w-xs mb-8">
              Premium fitness facility in Los Angeles. World-class equipment, expert coaching, 
              and a community dedicated to your transformation.
            </p>
            <div className="flex gap-4">
              {socialIcons.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-10 h-10 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-all duration-300"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] uppercase text-[var(--color-text)] mb-5">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] text-sm transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] uppercase text-[var(--color-text)] mb-5">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] text-sm transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] uppercase text-[var(--color-text)] mb-5">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] text-sm transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--color-border)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[var(--color-text-muted)] text-sm">
            &copy; {new Date().getFullYear()} MAX PRO GYM. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-[var(--color-text-muted)]">
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[var(--color-accent)] transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}