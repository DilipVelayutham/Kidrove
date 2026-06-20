import { useState } from 'react';
import { Bot, Sun, Moon, Zap, Palette, ChevronDown } from 'lucide-react';
import { ButtonLink } from '../common/ButtonLink';

interface NavbarProps {
  theme: string;
  setTheme: (theme: string) => void;
}

const navLinks = [
  { href: '#details', label: 'Details' },
  { href: '#curriculum', label: 'Syllabus' },
  { href: '#playground', label: 'Playground' },
  { href: '#outcomes', label: 'Outcomes' },
  { href: '#faq', label: 'FAQ' }
];

export function Navbar({ theme, setTheme }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const activeThemeIcon = () => {
    switch (theme) {
      case 'dark':
        return <Moon className="h-4 w-4 text-aqua" />;
      case 'cyberpunk':
        return <Zap className="h-4 w-4 text-ink" />;
      case 'light':
      default:
        return <Sun className="h-4 w-4 text-saffron" />;
    }
  };

  const activeThemeName = () => {
    switch (theme) {
      case 'dark':
        return 'Space Dark';
      case 'cyberpunk':
        return 'Cyberpunk';
      case 'light':
      default:
        return 'Light Tech';
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--color-border-glass)] bg-[var(--color-bg-glass)] text-ink backdrop-blur-xl transition-all duration-300">
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Primary navigation">
        <a href="#" className="focus-ring flex items-center gap-3 rounded-full" aria-label="Kidrove workshop home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-[var(--color-bg-page)] shadow-card transition duration-300 hover:rotate-6">
            <Bot className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-black tracking-tight">Kidrove</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring rounded-full text-sm font-bold text-muted transition hover:text-ink hover:scale-105"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Custom Theme Switcher Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="focus-ring flex items-center gap-2 rounded-full border border-ink/10 bg-white/40 dark:bg-white/5 px-3 py-1.5 text-xs font-black transition hover:bg-white/80"
              aria-label="Switch theme menu"
            >
              <Palette className="h-3.5 w-3.5 text-muted" />
              <span className="hidden sm:inline text-[11px]">{activeThemeName()}</span>
              {activeThemeIcon()}
              <ChevronDown className={`h-3 w-3 text-muted transition duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-40 origin-top-right rounded-2xl border border-[var(--color-border-glass)] bg-[var(--color-bg-glass)] p-1.5 shadow-soft backdrop-blur-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  {[
                    { id: 'light', name: 'Light Tech', icon: Sun, color: 'text-saffron' },
                    { id: 'dark', name: 'Space Dark', icon: Moon, color: 'text-aqua' },
                    { id: 'cyberpunk', name: 'Cyberpunk', icon: Zap, color: 'text-ink font-bold' }
                  ].map((t) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setTheme(t.id);
                          setDropdownOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-bold transition hover:bg-ink/5 dark:hover:bg-white/10 ${
                          theme === t.id ? 'bg-ink/5 dark:bg-white/10 text-ink' : 'text-muted'
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${t.color}`} />
                        {t.name}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <ButtonLink href="#register" variant="primary">
            Enroll Now
          </ButtonLink>
        </div>
      </nav>
    </header>
  );
}
