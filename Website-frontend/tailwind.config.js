/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        // decrease 7xl to narrow content and increase side borders
        '7xl': '64rem',
      },
    },
  },
  plugins: [],
  
}

