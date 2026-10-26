/** @type {import('tailwindcss').Config} */
export default {
  content:
      [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
      ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4CAF50',
          dark: '#388E3C',
          light: '#81C784',
        },
        secondary: {
          DEFAULT: '#FFC107',
          dark: '#FFA000',
          light: '#FFD54F',
        },
        success: '#4CAF50',
        warning: '#FF9800',
        error: '#F44336',
        info: '#2196F3',
      },
      fontFamily: {
        sans: ['Nunito', 'Arial', 'sans-serif'],
        // 拼读里的字母：和图片里的字母卡同一套字形（单层的 a 和 g、带弯钩的 t），见 tools/generate_letter_glyphs.py
        letters: ['"Andika Letters"', 'Nunito', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'shake': 'shake 0.5s ease-in-out',
        'scale-up': 'scale-up 0.3s ease-out',
      },
      keyframes: {
        shake: {
          '0%, 100%': {transform: 'translateX(0)'},
          '25%': {transform: 'translateX(-10px)'},
          '75%': {transform: 'translateX(10px)'},
        },
        'scale-up': {
          '0%': {transform: 'scale(0.8)', opacity: '0'},
          '100%': {transform: 'scale(1)', opacity: '1'},
        },
      },
    },
  },
  plugins: [],
}
