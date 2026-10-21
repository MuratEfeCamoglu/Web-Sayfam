import type { Config } from 'tailwindcss'

// Design tokens — "Akışkan" (fluid): night background, Flutter-blue light, one warm coral accent.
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
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        night: '#060913', // page background
        deep: '#0B1224', // raised surfaces
        snow: '#EEF3FA', // primary text
        mist: '#8A97AD', // secondary text
        sky: '#13B9FD', // Flutter light blue — primary light
        flutter: '#0553B1', // Flutter deep blue
        coral: '#FF7A59', // warm counter-accent
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
