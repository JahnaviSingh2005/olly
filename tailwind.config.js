/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Olly exact colors from --color-body-text / --color-main-background
        cream: "#ffffff",
        "cream-warm": "#FFF8EA",
        charcoal: "#161d25",
        "olly-yellow": "#FFC72C",
        "olly-yellow-dark": "#F2A900",
        "olly-magenta": "#AF1685",
        "olly-lime": "#E9FFAC",
        "olly-dark-green": "#006942",
        "gut-green": "#2F7A52",
        "gut-green-light": "#E7F3EA",
        "women-pink": "#E0607E",
        "women-pink-light": "#FBE9EE",
        "mood-purple": "#6F5FB5",
        "mood-purple-light": "#EFEAFB",
      },
      fontFamily: {
        // Nunito Sans is the closest freely-available match to Olly's Gotham
        display: ["Poppins", "ui-sans-serif", "sans-serif"],
        body: ["Nunito Sans", "ui-sans-serif", "sans-serif"],
      },
      fontSize: {
        // Olly uses 13px base body size
        "olly-body": ["13px", { lineHeight: "24px" }],
      },
      borderRadius: {
        blob: "2rem",
      },
    },
  },
  plugins: [],
}
