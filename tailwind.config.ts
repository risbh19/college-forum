import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F5F2EC',
        ink: '#15131C',
        muted: '#5B5766',
        line: '#CFC9DA',
        control: '#8490A5',
        indigo: {
          50: '#F2EFFF', 100: '#E7E0FF', 200: '#D0C4FF', 300: '#B4A0FA',
          400: '#8B6CEB', 500: '#704DDE', 600: '#5B3AC9', 700: '#4B2FA9',
          800: '#3F2989', 900: '#34256C', 950: '#21163F',
        },
        slate: { 400: '#66758B' },
        // Off Campus brand colors.
        oc: {
          paper: '#F5F2EC', ink: '#15131C', headline: '#101010', lavender: '#CDBEFF',
          'lavender-deep': '#5B3FD1', lime: '#D4FF4F', muted: '#5B5766', divider: '#CFC9DA',
        },
      },
      boxShadow: {
        panel: '3px 3px 0 #15131C',
        float: '5px 5px 0 #15131C',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Segoe UI', 'Arial', 'sans-serif'],
        'oc-sans': ['var(--font-inter)', 'Segoe UI', 'Arial', 'sans-serif'],
        'oc-display': ['var(--font-bricolage)', 'Segoe UI', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
