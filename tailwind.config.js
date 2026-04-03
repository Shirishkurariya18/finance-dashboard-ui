/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono:    ['"Space Mono"', 'monospace'],
        body:    ['Inter', 'sans-serif'],
      },
      colors: {
        void:  { DEFAULT: '#0a0a0f', 100: '#0f0f18', 200: '#16161f', 300: '#1e1e2a', 400: '#2a2a38', 500: '#3a3a50' },
        volt:  { DEFAULT: '#c8ff00', dim: '#a0cc00', faint: 'rgba(200,255,0,0.08)' },
        coral: { DEFAULT: '#ff4d6d', dim: '#cc3d57', faint: 'rgba(255,77,109,0.1)'  },
        ice:   { DEFAULT: '#00d4ff', dim: '#00a8cc', faint: 'rgba(0,212,255,0.08)'  },
        ash:   { 50: '#f0f0f5', 100: '#e0e0ea', 200: '#c0c0d0', 300: '#9090a8', 400: '#606078', 500: '#404058' },
      },
      borderRadius: { none: '0', sm: '2px', DEFAULT: '4px', md: '6px', lg: '8px', xl: '12px', '2xl': '16px' },
    },
  },
  plugins: [],
}
