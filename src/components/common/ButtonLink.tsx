interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export function ButtonLink({ href, children, variant = 'primary' }: ButtonLinkProps) {
  const classes =
    variant === 'primary'
      ? 'bg-ink text-[var(--color-bg-page)] shadow-soft hover:-translate-y-1 hover:opacity-90'
      : 'border border-ink/10 bg-[var(--color-bg-glass)] text-ink hover:-translate-y-1 hover:border-aqua/40 hover:bg-[var(--color-bg-card)]';

  return (
    <a
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-black transition ${classes}`}
    >
      {children}
    </a>
  );
}
