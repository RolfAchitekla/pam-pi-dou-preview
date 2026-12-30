/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@subframe/core/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          smoke: "#14110F",      // Noir fumé (étiquette, textes sur crème)
          gold: "#E0A63A",       // Or maïs (logo/titres sur NOIR uniquement, contraste 8.7)
          "gold-soft": "#F3C873",
          chili: "#B3191E",      // Rouge piment (boutons/accents sur CRÈME, contraste 6.2)
          "chili-dark": "#8F1317",
          cream: "#FBF4E6",      // Crème (fond principal du site)
          "cream-deep": "#F2E6CE",
          "cream-card": "#FFFDF8",
          lime: "#4F7A3A",       // Vert citron vert (pictos, touches secondaires)
          "lime-soft": "#E9F1E4",
          kraft: "#C9A87C",      // Sceau kraft (touche packaging)
          muted: "#5C5149",      // Texte secondaire haute lisibilité sur crème (>6:1)
          "muted-dark": "#D6CBB8", // Texte secondaire haute lisibilité sur noir (>10:1)
        },
      },
      fontFamily: {
        display: ['"Alfa Slab One"', "Georgia", "serif"],
        sans: ['"Work Sans"', "system-ui", "sans-serif"],
        accent: ['"Caveat"', "cursive"],
      },
      boxShadow: {
        card: "0 2px 10px -2px rgba(20, 17, 15, 0.06), 0 1px 3px rgba(20, 17, 15, 0.04)",
        lift: "0 16px 36px -12px rgba(20, 17, 15, 0.16), 0 4px 12px -4px rgba(20, 17, 15, 0.08)",
        drawer: "-12px 0 40px -8px rgba(20, 17, 15, 0.25)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};
