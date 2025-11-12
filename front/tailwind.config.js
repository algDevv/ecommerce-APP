/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
<<<<<<< HEAD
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
=======
      boxShadow: {
        'black-md': '0 4px 6px rgba(0, 0, 0, 0.5)', // shadow noir medium
        'black-lg': '0 10px 15px rgba(0, 0, 0, 0.5)', // shadow noir large
>>>>>>> 3625d4f (feat(cart&checkout) - INstallation de daisy ui, layout pour la partie gauche de la page panier terminer)
      },
      colors: {
        white: "#fff",
        "green-dark": "#202F19",
        "gray-light": "#f3f4f6",
        gray: "#6b7280",
        black: "#000",
        transparent: 'transparent',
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
<<<<<<< HEAD
};

=======
};
>>>>>>> 3625d4f (feat(cart&checkout) - INstallation de daisy ui, layout pour la partie gauche de la page panier terminer)
