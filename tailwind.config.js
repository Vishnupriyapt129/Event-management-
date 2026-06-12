export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#800020", // Maroon
        secondary: "#D4AF37", // Gold
        ivory: "#FFF8F0",
        cream: "#F5E6D3",
        darkbrown: "#3A2A2A",
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      borderRadius: {
        'card': '16px',
      },
      boxShadow: {
        'premium': '0 10px 30px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
