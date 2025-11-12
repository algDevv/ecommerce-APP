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

        backgroundImage: {
          "hero-pattern":
            "url('https://images.unsplash.com/photo-1529027467590-53b96b2a71a2?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1200')",
          dropShadow: {
            text: "0 4px 12px rgba(0, 0, 0, 0.5)",
          },
        dropShadow: {
          text: "0 4px 12px rgba(0, 0, 0, 0.5)",
        },
      },
    },
  },

  plugins: [],
};

