/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        matrix: {
          bg: '#02050a',
          panel: 'rgba(6, 14, 26, 0.35)',
          border: 'rgba(0, 210, 255, 0.15)',
          cyan: '#00d2ff',
          green: '#00ff66',
          red: '#ff3333',
          orange: '#ff9900',
          text: '#d1f4ff',
          muted: '#4b7285'
        }
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 210, 255, 0.25), inset 0 0 10px rgba(0, 210, 255, 0.1)',
        'glow-green': '0 0 20px rgba(0, 255, 102, 0.25), inset 0 0 10px rgba(0, 255, 102, 0.1)',
        'glow-red': '0 0 20px rgba(255, 51, 51, 0.25), inset 0 0 10px rgba(255, 51, 51, 0.1)',
        'orb-ambient': '0 0 60px rgba(0, 210, 255, 0.15)'
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Share Tech Mono', 'monospace']
      },
      animation: {
        'ticker-scroll': 'ticker 25s linear infinite',
        'subtle-pulse': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      }
    },
  },
  plugins: [],
}