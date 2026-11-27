import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#f6f4ef',
          card: '#fdfcf9',
          raised: '#edeae2',
          border: 'rgba(24, 29, 38, 0.09)',
        },
        ink: {
          DEFAULT: '#181d26',
          secondary: '#4a5363',
          muted: '#6b7485',
        },
        gov: {
          50: '#f0f5fa',
          100: '#e1ecf5',
          200: '#c3d9eb',
          300: '#95bedd',
          400: '#609dcc',
          500: '#3c81b8',
          600: '#2c679a',
          700: '#25537d',
          800: '#224667',
          900: '#1b3753',
          950: '#0d1f31',
        },
        civic: {
          primary: '#1b3753',    // Deep Civic Ink
          accent: '#25537d',     // Restrained Action Ink
          gold: '#b45309',       // Muted Amber / Warning
          emerald: '#15803d',    // Resolved Green
          rose: '#b91c1c',       // High Risk / Urgent Red
          surface: '#fafafa',
          border: '#e5e7eb',
        },
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.04)',
        float: '0 8px 24px 0 rgb(24 29 38 / 0.06)',
      },
      transitionTimingFunction: {
        civic: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
