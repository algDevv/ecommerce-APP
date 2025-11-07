/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        green: "var(--green)",         
        "green-dark": "var(--green-dark)",
        gray: "var(--gray)",
        "gray-light": "var(--gray-light)",
      },
    },
  },

  plugins: [],
};

