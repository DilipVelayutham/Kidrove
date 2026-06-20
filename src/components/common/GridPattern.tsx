interface GridPatternProps {
  className?: string;
  size?: number;
}

export function GridPattern({ className = '', size = 48 }: GridPatternProps) {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      <svg className="h-full w-full opacity-60" width="100%" height="100%">
        <defs>
          <pattern
            id="grid-pattern-svg"
            width={size}
            height={size}
            patternUnits="userSpaceOnUse"
            x="-1"
            y="-1"
          >
            <path
              d={`M ${size} 0 L 0 0 0 ${size}`}
              fill="none"
              stroke="var(--color-grid-lines)"
              strokeWidth="1.2"
            />
            <circle
              cx="0"
              cy="0"
              r="2"
              fill="var(--color-aqua)"
              className="opacity-40"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-svg)" />
      </svg>
      {/* Decorative vertical/horizontal divider lines */}
      <div className="absolute inset-y-0 left-1/4 w-[1px] bg-gradient-to-b from-transparent via-aqua/10 to-transparent" />
      <div className="absolute inset-y-0 right-1/4 w-[1px] bg-gradient-to-b from-transparent via-aqua/10 to-transparent" />
    </div>
  );
}
