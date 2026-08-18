/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './projects/*.html'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b0a',
        inksoft: '#141412',
        inksoft2: '#1c1c18',
        paper: '#f5f3ef',
        muted: '#a8a29b',
        accent: { DEFAULT: '#2f5fd1', hover: '#3d6de0', light: '#90aaf0' },
      },
      fontFamily: {
        display: ['Cabinet Grotesk', 'General Sans', 'sans-serif'],
        sans: ['General Sans', 'system-ui', 'sans-serif'],
      },
      maxWidth: { container: '1200px', prose: '70ch' },
      borderRadius: { xl2: '1.75rem' },
    },
  },
  plugins: [],
};
