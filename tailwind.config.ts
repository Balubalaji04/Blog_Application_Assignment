import type { Config } from 'tailwindcss'

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.375rem',
      },
      colors: {
        background: 'hsl(222 47% 4%)',
        foreground: 'hsl(210 40% 98%)',
        muted: 'hsl(217 33% 17%)',
        mutedForeground: 'hsl(215 20% 65%)',
        card: 'hsl(222 47% 6%)',
        cardForeground: 'hsl(210 40% 98%)',
        border: 'hsl(217 33% 20%)',
        ring: 'hsl(217 91% 60%)',
        primary: 'hsl(217 91% 60%)',
        primaryForeground: 'hsl(210 40% 98%)',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,.35)',
      },
    },
  },
  plugins: [],
} satisfies Config

