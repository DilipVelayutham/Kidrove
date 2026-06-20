import { Mail, MapPin, Phone } from 'lucide-react';

const quickLinks = [
  { href: '#details', label: 'Workshop Details' },
  { href: '#curriculum', label: 'Syllabus Timeline' },
  { href: '#playground', label: 'Rover Playground' },
  { href: '#outcomes', label: 'Learning Outcomes' },
  { href: '#register', label: 'Register' }
];

export function Footer() {
  return (
    <footer className="bg-[#070b13] py-12 text-white border-t border-white/5">
      <div className="container-page grid gap-10 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <h2 className="text-2xl font-black">AI & Robotics Summer Workshop</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/70 font-medium">
            A premium 4-week online workshop for young builders ready to explore AI, robotics logic, sensors, and automation.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.18em] text-aqua">Quick links</h3>
          <ul className="mt-4 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="focus-ring rounded text-sm text-white/60 transition hover:text-white hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.18em] text-aqua">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/60 font-medium">
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-saffron" aria-hidden="true" />
              hello@kidrove.in
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-saffron" aria-hidden="true" />
              +91 98765 43210
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-saffron" aria-hidden="true" />
              Online cohort across India
            </li>
          </ul>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/5 pt-6 text-xs text-white/40 font-mono">
        © 2026 Kidrove. All rights reserved. Built with passion for young makers.
      </div>
    </footer>
  );
}
