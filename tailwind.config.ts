import type { Config } from 'tailwindcss'

// Design tokens — night navy background, Flutter blues as the accent (CSS variables in globals.css).
const mix = (v: string) => `color-mix(in oklab, var(${v}) calc(<alpha-value> * 100%), transparent)`

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        bg: mix('--bg'),
        fg: mix('--fg'),
        accent: mix('--accent'),
        onaccent: mix('--on-accent'),
        accentdeep: mix('--accent-deep'),
        muted: '#97a4ba', // mist, lifted a little for readability
        line: 'rgba(238, 243, 250, 0.12)',
        surface: '#0b1224', // deep — raised panels
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.22, 1, 0.36, 1)',
        curtain: 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        spin: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'spin-slow': 'spin 18s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
