/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f7f1e8',
        ink: '#181614',
        sand: '#d8c8af',
        clay: '#aa7b52',
        pine: '#23352d',
        mist: '#ebe4d8',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        halo: '0 30px 80px rgba(35, 53, 45, 0.16)',
      },
      backgroundImage: {
        grain:
          'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35), transparent 30%), radial-gradient(circle at 80% 0%, rgba(170,123,82,0.16), transparent 22%), linear-gradient(135deg, rgba(247,241,232,1), rgba(235,228,216,1))',
      },
    },
  },
  plugins: [],
}
