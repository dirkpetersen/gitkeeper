import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors (anonymized from OSU brand)
        primary: {
          DEFAULT: '#D73F09',
          50: '#FEF3EE',
          100: '#FCE4D8',
          200: '#F9C5AC',
          300: '#F5A07A',
          400: '#EF7142',
          500: '#D73F09',
          600: '#C23708',
          700: '#9C2D07',
          800: '#7D2506',
          900: '#661F05',
        },
        // Secondary accent colors
        pine: '#4A773C',
        tide: '#00859B',
        luminance: '#FFB500',
        stratosphere: '#006A8E',
        moss: '#C4D6A4',
        seafoam: '#B8DDE1',
        candela: '#FDD26E',
        moondust: '#C6DAE7',
        // Neutral colors
        dark: '#212529',
        body: '#423e3c',
        'off-white': '#f7f5f5',
        nav: '#e9e5e4',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
