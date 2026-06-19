interface BadgeProps {
  children: React.ReactNode;
}

export function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-aqua/20 bg-aqua/10 px-4 py-2 text-sm font-semibold text-ink">
      {children}
    </span>
  );
}
