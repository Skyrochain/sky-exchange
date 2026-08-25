/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Sky Exchange design tokens
        ink: "#08120D",        // near-black green-ink background
        surface: "#0F1F17",    // panel surface
        surface2: "#152A1F",   // raised surface / hover
        line: "#1E3A2B",       // hairline borders
        forest: "#123524",     // dark green (brand primary)
        pine: "#1B5E3A",       // mid green
        mint: "#6EE7A8",       // light green accent (bullish)
        mintDim: "#3E7A5C",    // muted mint for secondary text
        paper: "#EAF6EE",      // light green-white for text on dark
        rose: "#E5484D",       // bearish/sell red
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(110, 231, 168, 0.35)",
      },
    },
  },
  plugins: [],
};
