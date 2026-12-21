import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        topsoil: '#1F120A',
        humus: '#2E1B10',
        loam: '#3D2616',
        umber: '#6F4224',
        clay: '#B97C4F',
        sand: '#E7CFA8',
        sprout: '#8FB56A',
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
