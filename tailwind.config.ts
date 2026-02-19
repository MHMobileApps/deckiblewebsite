import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',
        mist: '#F5F7FF',
        accent: '#6D28D9',
        electric: '#7C3AED',
        coral: '#FB7185',
        aqua: '#06B6D4',
        sun: '#F59E0B'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15,23,42,0.08)'
      }
    }
  },
  plugins: []
};

export default config;
