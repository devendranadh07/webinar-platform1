module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        /* Educational Webinar colorful palette */
        conform: {
          50: '#fff5f7',
          100: '#ffe3e8',
          200: '#ffd0dd',
          300: '#ffb0c6',
          400: '#ff87a8',
          500: '#ff6b8f',
          600: '#ff4d7a',
          700: '#d63b66',
          800: '#a72b4f',
          900: '#7a1d3a'
        },
        primary: {
          DEFAULT: '#9B5DE5',
          light: '#C49BF1',
          dark: '#6B3DCB'
        },
        accent: '#FF6B6B',
        accent2: '#FFD93D',
        accent3: '#4D96FF',
        surface: '#ffffff',
        panel: '#fff7fb',
        muted: '#6b7280'
      },
      boxShadow: {
        'soft-lg': '0 12px 30px rgba(2,6,23,0.6)'
      }
    },
  },
  plugins: [],
}
