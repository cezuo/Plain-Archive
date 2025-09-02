/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        form: [
          '"Courier New"',
          'Consolas',
          '"Lucida Console"',
          'Menlo',
          'Monaco',
          'ui-monospace',
          'monospace',
        ],
        brand: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
