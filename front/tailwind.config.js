/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        dropShadow: {
          text: "0 4px 12px rgba(0, 0, 0, 0.5)",
        },
        boxShadow: {
          'black-md': '0 4px 6px rgba(0, 0, 0, 0.5)', // shadow noir medium
          'black-lg': '0 10px 15px rgba(0, 0, 0, 0.5)', // shadow noir large
        },
        keyframes: {
          fillBar: {
            '0%': { width: '0%' },
            '100%': { width: '100%' }
          }
        },
        animation: {
          'fill-bar': 'fillBar 2s ease-out forwards',
          'fill-bar-fast': 'fillBar 1s ease-out forwards',
          'fill-bar-slow': 'fillBar 3s ease-out forwards',
        }
      },
    },
    plugins: [],
  } 
};