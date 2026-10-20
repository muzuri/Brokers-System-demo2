/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      // BrokerDesk design tokens. The screens use the same hex values; use these names in new code.
      colors: {
        ink: '#1B1F24',
        muted: '#5B616B',
        line: '#DEDBD2',
        canvas: '#F4F3EF',
        rail: '#ECEAE3',
        brand: { DEFAULT: '#1F5F8B', dark: '#174766', soft: '#E3EDF5' },
        danger: { DEFAULT: '#A8261B', soft: '#FBE9E7' },
        warning: { DEFAULT: '#8A4B08', soft: '#FCF0DC' },
        success: { DEFAULT: '#1E6B3A', soft: '#E4F2E8' },
      },
    },
  },
  plugins: [],
};
