/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        royalblue: "#0F3E73",
        gold:      "#F8D84E",
        lightblue: "#E3F0FF",
      },
      fontFamily: {
        heading: ["Cinzel", "serif"],
        body:    ["Rubik", "sans-serif"],
      }
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [{
      clash: {
        primary: "#0F3E73",
        secondary: "#F8D84E",
        accent: "#94C2FF",
        neutral: "#1E1E2F",
        "base-100": "#1E1E2F",
        info:    "#94C2FF",
        success: "#F8D84E",
        warning: "#f2a900",
        error:   "#F95F62",
      },
    }],
  },
}
