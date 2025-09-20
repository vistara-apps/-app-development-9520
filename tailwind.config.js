/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(240, 80%, 50%)',
        secondary: 'hsl(180, 60%, 45%)',
        accent: 'hsl(30, 90%, 55%)',
        surface: 'hsl(220, 15%, 100%)',
        bg: 'hsl(220, 15%, 98%)',
        border: 'hsl(220, 20%, 90%)',
        'text-primary': 'hsl(220, 20%, 15%)',
        'text-secondary': 'hsl(220, 20%, 35%)',
      },
      borderRadius: {
        'sm': '0.375rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'full': '9999px',
      },
      spacing: {
        'xs': '0.5rem',
        'sm': '1rem',
        'md': '1.5rem',
        'lg': '2rem',
        'xl': '3rem',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 hsla(0,0%,0%,0.05)',
        'md': '0 4px 6px -1px hsla(0,0%,0%,0.1), 0 2px 4px -2px hsla(0,0%,0%,0.1)',
        'lg': '0 10px 15px -3px hsla(0,0%,0%,0.1), 0 4px 6px -4px hsla(0,0%,0%,0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}