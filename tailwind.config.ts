import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FBF7F3',
        latte: '#EFE3D7',
        cocoa: '#3A2216',
        mocha: '#6B4430',
        caramel: '#B07A52',
        plum: '#4F2479',
        violet: '#8E5CC8',
        lilac: '#E6DAF5',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
