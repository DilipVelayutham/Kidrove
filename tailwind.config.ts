import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#102033',
        muted: '#607086',
        cream: '#FFF8EE',
        saffron: '#FFB43B',
        coral: '#FF6F61',
        aqua: '#20C6B7',
        violet: '#7367F0',
        sky: '#EAF8FF'
      },
      boxShadow: {
        soft: '0 18px 60px rgba(16, 32, 51, 0.12)',
        card: '0 16px 40px rgba(16, 32, 51, 0.09)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' }
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        orbit: 'orbit 18s linear infinite',
        shimmer: 'shimmer 2.2s linear infinite'
      }
    }
  },
  plugins: []
};

export default config;
