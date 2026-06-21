import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#113946',
          light: '#1a4d5e',
          dark: '#0a2530',
        },
        secondary: '#F0F0F0',
      },
    },
  },
  plugins: [],
}

export default config