import type { Config } from 'tailwindcss';
import daisyui from 'daisyui';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',  // ✅ Includes files inside app/
    './components/**/*.{js,ts,jsx,tsx}', // optional, if you have a components/ folder
    './pages/**/*.{js,ts,jsx,tsx}', // optional, if you use pages/
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [daisyui],
};

export default config;
