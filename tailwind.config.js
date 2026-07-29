/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Tight"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        heading: ['"Inter Tight"', 'sans-serif'],
        body: ['"Inter Tight"', 'sans-serif'],
      },
      colors: {
        brandText: '#545454',
        brandGlow: '#EAFE79',
      }
    },
  },
  plugins: [],
}
