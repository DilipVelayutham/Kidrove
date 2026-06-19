interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export function ButtonLink({ href, children, variant = 'primary' }: ButtonLinkProps) {
  const classes =
    variant === 'primary'
      ? 'bg-ink text-white shadow-soft hover:-translate-y-1 hover:bg-[#182d45]'
      : 'border border-ink/10 bg-white/80 text-ink hover:-translate-y-1 hover:border-aqua/40 hover:bg-white';

  return (
    <a
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-bold transition ${classes}`}
    >
      {children}
    </a>
  );
}
