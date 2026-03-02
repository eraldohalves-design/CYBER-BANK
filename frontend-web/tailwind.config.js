/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-green': '#00ff9f',
        'cyber-blue': '#00d9ff',
        'cyber-dark': '#0a0e27',
        'cyber-darker': '#050814',
      },
      fontFamily: {
        'cyber': ['Orbitron', 'sans-serif'],
      },
      boxShadow: {
        'neon-green': '0 0 10px #00ff9f, 0 0 20px #00ff9f, 0 0 30px #00ff9f',
        'neon-blue': '0 0 10px #00d9ff, 0 0 20px #00d9ff, 0 0 30px #00d9ff',
      },
    },
  },
  plugins: [],
}
