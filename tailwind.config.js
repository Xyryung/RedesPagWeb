/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#007A1F', light: '#00A82D', soft: '#E8F5EA' },
        ink: '#0F1412',
        muted: '#6B7280',
        data: '#2563EB', voice: '#16A34A', cctv: '#7C3AED', ap: '#F97316', fiber: '#06B6D4',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
