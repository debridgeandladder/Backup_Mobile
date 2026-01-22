/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#21A664',
          dark: '#176947',
          light: '#4DD18B',
        },
        secondary: {
          DEFAULT: '#2164A6',
          dark: '#1a4f7a',
          light: '#4a90c7',
        },
        background: {
          light: '#F7FAF8',
          dark: '#061A11',
        },
        card: {
          light: '#222222cc',
          dark: '#ffffff1a',
        },
        text: {
          heading: {
            light: '#176947',
            dark: '#E5F7EE',
          },
          paragraph: {
            light: '#333333',
            dark: '#E0E0E0',
          },
          sub: {
            light: '#666666',
            dark: '#B0B0B0',
          },
        },
        success: '#21A664',
        error: '#FF4B4B',
        muted: '#6B7280',
        accent: '#3B82F6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': '12px',
        'sm': '14px',
        'base': '16px',
        'lg': '18px',
        'xl': '20px',
        '2xl': '24px',
        '3xl': '30px',
        '4xl': '36px',
        '5xl': '48px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'card': '0 4px 12px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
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
};
