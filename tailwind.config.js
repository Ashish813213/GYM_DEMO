/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        surface: '#0F0F0F',
        card: '#171717',
        border: 'rgba(255,255,255,0.08)',
        textPrimary: '#FFFFFF',
        textSecondary: '#B8B8B8',
        textMuted: '#8A8A8A',
        // Electric Lime accent
        accent: '#C6FF3B',
        accentHover: '#B0E035',
      },
      fontFamily: {
        heading: ['Bebas Neue', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        'content': '1200px',
      },
      spacing: {
        'section': '160px',
        'section-sm': '120px',
      },
      borderRadius: {
        'card': '20px',
        'btn': '12px',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.3), 0 1px 3px rgba(0,0,0,0.2)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.4), 0 2px 6px rgba(0,0,0,0.25)',
      },
      transitionDuration: {
        '400': '400ms',
        '500': '500ms',
        '600': '600ms',
        '700': '700ms',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'quart-out': 'cubic-bezier(0.25, 1, 0.5, 1)',
      },
    },
  },
  plugins: [],
}