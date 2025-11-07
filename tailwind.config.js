export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff6f0',
          100: '#ffead9',
          500: '#fc8019',
          600: '#e67a1a',
          700: '#cc6b17',
        },
        secondary: '#282c3f',
        text: {
          primary: '#3d4152',
          secondary: '#686b78',
          light: '#93959f',
        },
        background: {
          light: '#f8f8f8',
        },
        border: '#e9e9eb',
        success: '#60b246',
        error: '#e46a76',
        warning: '#f9a62b',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'custom': '0 1px 18px rgba(0, 0, 0, 0.1)',
        'custom-light': '0 1px 8px rgba(0, 0, 0, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}