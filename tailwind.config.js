/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef7ff', 100: '#d9ecff', 200: '#bcdcff', 300: '#8ec7ff',
          400: '#59a8ff', 500: '#3287f7', 600: '#1c69ec', 700: '#1554d9',
          800: '#1845b0', 900: '#1a3d8b', 950: '#152a56',
        },
        accent: {
          50: '#fef3e2', 100: '#fde3c3', 200: '#fbc989', 300: '#f7a94e',
          400: '#f28524', 500: '#ec6a12', 600: '#cf4f0b', 700: '#ab3a0c',
          800: '#8a3011', 900: '#712910', 950: '#3d1206',
        },
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out both',
        'slide-up': 'slideUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
