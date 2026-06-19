import { Bot } from 'lucide-react';
import { ButtonLink } from '../common/ButtonLink';

const navLinks = [
  { href: '#details', label: 'Details' },
  { href: '#outcomes', label: 'Outcomes' },
  { href: '#faq', label: 'FAQ' }
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/70 bg-white/75 backdrop-blur-xl">
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Primary navigation">
        <a href="#" className="focus-ring flex items-center gap-3 rounded-full" aria-label="Kidrove workshop home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-white shadow-card">
            <Bot className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-black tracking-tight">Kidrove</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="focus-ring rounded-full text-sm font-bold text-muted transition hover:text-ink">
              {link.label}
            </a>
          ))}
        </div>

        <ButtonLink href="#register">Enroll Now</ButtonLink>
      </nav>
    </header>
  );
}
