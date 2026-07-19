import { useState, useEffect } from 'react';
import { useScrollPosition } from '../hooks/useIntersectionObserver';
import { Menu, X, Dumbbell } from 'lucide-react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#features', label: 'Features' },
  { href: '#trainers', label: 'Trainers' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollY = useScrollPosition();

  useEffect(() => {
    setScrolled(scrollY > 50);
  }, [scrollY]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-[var(--color-surface)]/95 backdrop-blur-md border-b border-[var(--color-border)]' 
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-[1200px] px-6 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="MAX PRO GYM Home">
          <div className="w-10 h-10 rounded-lg bg-[var(--color-accent)] flex items-center justify-center">
            <Dumbbell size={20} className="text-[var(--color-bg)]" strokeWidth={2.5} />
          </div>
          <span className="font-heading text-xl tracking-[0.1em] uppercase">MAX PRO</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] text-sm font-medium tracking-[0.1em] uppercase transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="#contact" className="btn-secondary text-sm px-6 py-2.5">
            Free Trial
          </a>
          <a href="#contact" className="btn-primary text-sm px-6 py-2.5">
            <span>Join Now</span>
          </a>
        </div>

        <button
          className="md:hidden p-2 text-[var(--color-text)]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-[var(--color-surface)] border-t border-[var(--color-border)] py-6 px-6">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] text-base font-medium tracking-[0.1em] uppercase transition-colors duration-300 py-2"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-[var(--color-border)]">
              <a href="#contact" className="btn-secondary text-sm px-6 py-2.5 text-center">Free Trial</a>
              <a href="#contact" className="btn-primary text-sm px-6 py-2.5 text-center">
                <span>Join Now</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}