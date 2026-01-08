import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium citrus/neon accents
        accent: {
          lime: '#bef264',    // lime-300
          cyan: '#67e8f9',    // cyan-300
          amber: '#fcd34d',   // amber-300
        },
        // Risk colors optimizados para dark bg
        risk: {
          low: '#86efac',      // green-300 (excelente contraste sobre zinc-950)
          medium: '#fde047',   // yellow-300
          high: '#fca5a5',     // red-300
        },
        // Zinc scale para dark premium
        zinc: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
          950: '#09090b',
        },
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.5)',
        'card': '0 4px 12px rgba(0, 0, 0, 0.6)',
        'elevated': '0 8px 24px rgba(0, 0, 0, 0.7)',
        'glow-lime': '0 0 20px rgba(190, 242, 100, 0.4)',
        'glow-cyan': '0 0 20px rgba(103, 232, 249, 0.4)',
        'glow-amber': '0 0 20px rgba(252, 211, 77, 0.4)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
      },
      keyframes: {
        'fade-in': {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        'slide-up': {
          'from': { 
            opacity: '0',
            transform: 'translateY(10px)'
          },
          'to': { 
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;

