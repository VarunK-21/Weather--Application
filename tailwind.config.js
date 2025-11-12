/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2b8cee',
        'background-light': '#f6f7f8',
        'background-dark': '#0a0e12',
        'surface-dark': '#131a22',
        'surface-light': '#ffffff',
        'border-dark': '#2a3b4e',
        'border-light': '#e5e7eb',
        'text-primary-dark': '#e5e7eb',
        'text-primary-light': '#1f2937',
        'text-secondary-dark': '#8899ae',
        'text-secondary-light': '#6b7280',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
}

