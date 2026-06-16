import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],

  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },

      colors: {
        primary: {
          50: '#EDF3F8',
          100: '#D0E1ED',
          200: '#A1C3DB',
          300: '#72A5C8',
          400: '#4387B5',
          500: '#1469A2',
          600: '#0F5285',
          700: '#0B3D69',
          800: '#063354',
          900: '#042A4B',
          950: '#021624',
        },

        accent: {
          50: '#EFFCFB',
          100: '#D1F6F4',
          200: '#A3EDEA',
          300: '#6FE0DC',
          400: '#3BCCC8',
          500: '#0FB5AE',
          600: '#0C948D',
          700: '#0A736E',
          800: '#07524E',
          900: '#04302E',
        },

        surface: {
          50: '#F7F9FC',
          100: '#EEF2F7',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
      },

      spacing: {
        18: '4.5rem',
        88: '22rem',
        112: '28rem',
        128: '32rem',
      },

      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },

      boxShadow: {
        card: '0 1px 3px 0 rgba(6, 51, 84, 0.06), 0 4px 16px 0 rgba(6, 51, 84, 0.04)',
        'card-hover':
          '0 4px 12px 0 rgba(6, 51, 84, 0.1), 0 8px 32px 0 rgba(6, 51, 84, 0.08)',
        input: '0 1px 2px 0 rgba(6, 51, 84, 0.04)',
        'input-focus': '0 0 0 3px rgba(15, 181, 174, 0.18)',
        brand: '0 8px 32px rgba(6, 51, 84, 0.24)',
      },

      transitionDuration: {
        250: '250ms',
      },

      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          from: { opacity: '0', transform: 'translateX(-16px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },

      animation: {
        'fade-in': 'fade-in 0.4s ease-out forwards',
        'slide-in-left': 'slide-in-left 0.5s ease-out forwards',
        'spin-slow': 'spin 2s linear infinite',
      },
    },
  },

  plugins: [],
};

export default config;
