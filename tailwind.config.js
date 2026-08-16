/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#07090e',
          surface: '#0d111a',
          card: '#131926',
          border: '#1f293d',
          violet: '#8b5cf6',
          cyan: '#06b6d4',
          emerald: '#10b981',
          amber: '#f59e0b',
          rose: '#f43f5e',
          muted: '#64748b'
        }
      },
      fontFamily: {
        mono: ['Fira Code', 'JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(6,182,212,0.15) 100%)',
        'cyber-glow': 'radial-gradient(circle at 50% 0%, rgba(139,92,246,0.2) 0%, rgba(6,182,212,0.05) 50%, transparent 80%)'
      },
      boxShadow: {
        'cyber': '0 0 20px -5px rgba(139, 92, 246, 0.3)',
        'cyan-glow': '0 0 15px -3px rgba(6, 182, 212, 0.4)',
        'rose-glow': '0 0 15px -3px rgba(244, 63, 94, 0.4)',
      }
    },
  },
  plugins: [],
}
