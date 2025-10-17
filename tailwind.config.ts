import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6E60F9',
          foreground: '#0F0A3C',
          muted: '#E8E7FD'
        },
        fairness: '#2FBF71',
        bias: '#E84545',
        asymmetry: '#FFB400'
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        glow: '0 0 25px rgba(110, 96, 249, 0.35)'
      }
    }
  },
  plugins: [animate]
};

export default config;
