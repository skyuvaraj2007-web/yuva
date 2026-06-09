import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Royal Purple
        'purple-dark': '#1a0a2e',
        'purple-main': '#6a2d92',
        'purple-light': '#a855f7',
        // Neon Blue
        'blue-neon': '#00d4ff',
        'blue-dark': '#0066cc',
        'blue-light': '#00b8ff',
        // Soft Pink
        'pink-soft': '#ffc0cb',
        'pink-main': '#ff69b4',
        'pink-dark': '#ff1493',
        // Rose Gold
        'rose-gold': '#b76e79',
        'rose-light': '#f0c0ae',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Playfair Display', 'serif'],
      },
      backdropBlur: {
        'xs': '2px',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'bounce-slow': 'bounce 2s infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(168, 85, 247, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(168, 85, 247, 0.8)' },
        },
      },
      boxShadow: {
        'glow-purple': '0 0 20px rgba(168, 85, 247, 0.5)',
        'glow-pink': '0 0 20px rgba(255, 105, 180, 0.5)',
        'glow-blue': '0 0 20px rgba(0, 212, 255, 0.5)',
      },
    },
  },
  plugins: [],
}
export default config
