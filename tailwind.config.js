// Palette del nuovo design: carta, inchiostro, vermiglio, indaco. Le scale sostituiscono quelle di Tailwind
// così le classi già usate (amber, red, gray, blue) prendono i colori nuovi senza toccarle una per una.
export default {
  content: ["./index.html", "./src/**/*.jsx"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ['"Zen Kaku Gothic New"', "Inter", "sans-serif"],
      },
      colors: {
        amber: { 50: "#F6F4EF", 100: "#EFEBE4", 200: "#E3DED6", 300: "#D9D3C9", 400: "#BDB5A9", 500: "#8A847C", 600: "#6B6660", 700: "#5E5A55", 800: "#2A2724", 900: "#1D1B19" },
        gray: { 50: "#FBFAF7", 100: "#F0ECE5", 200: "#E3DED6", 300: "#D9D3C9", 400: "#78726A", 500: "#6B6660", 600: "#5E5A55", 700: "#3E3A36", 800: "#2A2724", 900: "#1D1B19" },
        red: { 50: "#FBEDEB", 100: "#F5DEDB", 200: "#ECC3BE", 300: "#E09A92", 400: "#D06A60", 500: "#C2453A", 600: "#B3261E", 700: "#8C1D17", 800: "#74170F", 900: "#5C120C" },
        blue: { 50: "#EEF1F7", 100: "#DCE3EF", 200: "#C9D3E8", 600: "#34405C", 700: "#2B3E66", 800: "#24334F", 900: "#1F2A44" },
      },
    },
  },
  plugins: [],
};
