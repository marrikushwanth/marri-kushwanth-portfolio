/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050b18',
        panel: '#0a1426',
        edge: '#16263f',
        muted: '#8fa3c0',
        accent: { DEFAULT: '#2f7bff', cyan: '#22d3ee', violet: '#7c5cff' },
      },
      keyframes: { spin360: { to: { transform: 'rotate(360deg)' } }, floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } } },
      animation: { spin360: 'spin360 14s linear infinite', floaty: 'floaty 6s ease-in-out infinite' },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
