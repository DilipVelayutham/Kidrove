import type { Config } from 'tailwindcss';

const withOpacity = (variableName: string) => {
  return ({ opacityValue }: { opacityValue?: number }) => {
    if (opacityValue !== undefined) {
      return `rgb(var(${variableName}) / ${opacityValue})`;
    }
    return `rgb(var(${variableName}))`;
  };
};

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: withOpacity('--color-ink-rgb'),
        muted: withOpacity('--color-muted-rgb'),
        cream: withOpacity('--color-cream-rgb'),
        saffron: withOpacity('--color-saffron-rgb'),
        coral: withOpacity('--color-coral-rgb'),
        aqua: withOpacity('--color-aqua-rgb'),
        violet: withOpacity('--color-violet-rgb'),
        sky: withOpacity('--color-sky-rgb'),
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        card: 'var(--shadow-card)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseNeon: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        orbit: 'orbit 18s linear infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        'pulse-neon': 'pulseNeon 3s infinite ease-in-out',
      },
    },
  },
  plugins: [],
};

export default config;
