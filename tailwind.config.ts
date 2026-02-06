import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forge: {
          950: '#070707',
          900: '#0c0c0c',
          850: '#121212',
          800: '#181818',
          700: '#232323',
          600: '#2f2f2f',
          500: '#3a3a3a',
          400: '#505050',
          300: '#6a6a6a'
        },
        ember: {
          500: '#b66a2b',
          400: '#cf8037',
          300: '#e0a061'
        }
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'forge-radial': 'radial-gradient(circle at top, rgba(182,106,43,0.25), transparent 55%)',
        'forge-grid': 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)'
      },
      boxShadow: {
        forge: '0 0 0 1px rgba(255,255,255,0.06), 0 16px 40px rgba(0,0,0,0.6)'
      }
    }
  },
  plugins: []
};

export default config;
