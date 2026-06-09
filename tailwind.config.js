/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // SLAM OG Branding
        background: '#050505',
        surface: '#151515',
        'surface-elevated': '#1C1C1C',
        'surface-border': '#2A2A2A',
        primary: '#C9A24A',        // Gold
        'primary-hover': '#D4AF5A',
        accent: '#5FD2D6',         // Cyan
        'accent-hover': '#7EDDDF',
        foreground: '#F8F6F0',
        'foreground-muted': '#A0A0A0',
        // Pillar colors
        mind: '#8B5CF6',           // Purple for Zen ToT
        body: '#EF4444',           // Red for Forge Fit
        spirit: '#22C55E',         // Green for Zen Reset
        reflect: '#3B82F6',        // Blue for FineLine
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'gold': '0 0 20px rgba(201, 162, 74, 0.3)',
        'gold-lg': '0 0 40px rgba(201, 162, 74, 0.4)',
        'cyan': '0 0 20px rgba(95, 210, 214, 0.3)',
      },
      animation: {
        'pulse-gold': 'pulse-gold 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201, 162, 74, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(201, 162, 74, 0.5)' },
        },
        'glow': {
          '0%': { opacity: '0.7' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
