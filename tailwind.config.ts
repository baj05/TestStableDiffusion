import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          0: '#0a0a0f',
          1: '#12121a',
          2: '#1a1a2e',
          3: '#252540',
          4: '#2f2f50',
        },
        accent: {
          DEFAULT: '#7c5cff',
          hover: '#9b7fff',
          muted: 'rgba(124, 92, 255, 0.2)',
          glow: 'rgba(124, 92, 255, 0.4)',
        },
        success: '#22c55e',
        warning: '#f59e0b',
        danger: '#ef4444',
      },
      backdropBlur: {
        glass: '12px',
      },
      boxShadow: {
        glass: '0 0 0 1px rgba(255, 255, 255, 0.05), 0 8px 32px rgba(0, 0, 0, 0.3)',
        'glass-hover': '0 0 0 1px rgba(124, 92, 255, 0.3), 0 8px 32px rgba(0, 0, 0, 0.4)',
        glow: '0 0 20px rgba(124, 92, 255, 0.3)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(124, 92, 255, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(124, 92, 255, 0.4)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
