/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        archivo: ['"Archivo Black"', 'sans-serif'],
      },
      colors: {
        brand: {
          50: "#f1f7fa",
          100: "#dcebf1",
          200: "#bdd9e4",
          300: "#8fbed1",
          400: "#5a9ab6",
          500: "#3e7e9c",
          600: "#366884",
          700: "#345a72",
          800: "#2f485b",
          900: "#2b3e4e",
          950: "#182734",
        },
        // morning update
        'brand-dark': '#0F172A',
        'brand-darker': '#020617',
        'brand-light': '#F8FAFC',
        'brand-muted': '#94A3B8',
        'brand-primary': '#38BDF8',
        'brand-accent': '#71BAC6',
        'brand-accent-dark': '#5A9AA6',
        brandCinnamon: {
          50: '#fef9f3',
          100: '#fcf2e7',
          200: '#f8e5d0',
          300: '#f3d8b8',
          400: '#eecb9f',
          500: '#e9be87',
          600: '#dca368',
          700: '#b98251',
          800: '#916542',
          900: '#745138',
          950: '#402c1e',
        },
      },
      keyframes: {
        'loading-progress': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'sonar-ripple': {
          '0%': { transform: 'scale(0.1)', opacity: '1' },
          '70%': { opacity: '0.6' },
          '100%': { transform: 'scale(1.2)', opacity: '0' },
        },
        'fade-in': {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        'pulse-glow': {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0px 0px rgba(90, 154, 182, 0.3)' },
          '50%': { transform: 'scale(1.05)', boxShadow: '0 0 20px 10px rgba(90, 154, 182, 0)' },
        },
        'float-up': {
          '0%': { transform: 'translateY(0)', opacity: '0.7' },
          '100%': { transform: 'translateY(-150px)', opacity: '0' },
        },
      },
      animation: {
        'loading-progress': 'loading-progress 2s ease-in-out infinite',
        'sonar-ripple': 'sonar-ripple 2s cubic-bezier(0, 0.2, 0.8, 1) infinite',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
        'float-up': 'float-up linear infinite',
      },
    },
  },
  plugins: [],
}
