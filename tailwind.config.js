/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Rajdhani', 'sans-serif'],
        mono: ['Share Tech Mono', 'monospace'],
      },
      colors: {
        space: {
          900: '#05010f',
          800: '#0a0420',
          700: '#120a33',
          600: '#1c1147',
        },
        primary: {
          50: '#f5f0ff',
          100: '#e9defb',
          200: '#c9aaf6',
          300: '#a978f0',
          400: '#8a4ee8',
          500: '#7c2fe0',
          600: '#6419c4',
          700: '#4f129e',
          800: '#3a0c74',
          900: '#280853',
        },
        cyan: {
          glow: '#22e3ff',
        },
        pink: {
          glow: '#ff4dd2',
        },
        success: {
          400: '#34f5c5',
          500: '#10d99a',
        },
        warning: {
          400: '#ffd24d',
          500: '#ffb020',
        },
        error: {
          400: '#ff6b6b',
          500: '#ff3b5c',
        },
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(124, 47, 224, 0.6), 0 0 40px rgba(124, 47, 224, 0.3)',
        'glow-cyan': '0 0 20px rgba(34, 227, 255, 0.6), 0 0 40px rgba(34, 227, 255, 0.3)',
        'glow-pink': '0 0 20px rgba(255, 77, 210, 0.6), 0 0 40px rgba(255, 77, 210, 0.3)',
        'glow-success': '0 0 20px rgba(16, 217, 154, 0.6)',
        'glow-error': '0 0 20px rgba(255, 59, 92, 0.6)',
        'panel': '0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
        'key': '0 2px 0 rgba(0,0,0,0.55), 0 3px 8px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.07)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'twinkle': 'twinkle 4s ease-in-out infinite',
        'scan': 'scan 8s linear infinite',
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        'pop': 'pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
