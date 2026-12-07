/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#010104",
        "void-elevated": "#05060c",
        surface: "#090b12",
        accent: "#ea580c",
        "accent-bright": "#f97316",
        "accent-soft": "#fb923c",
        "accent-pale": "#fdba74",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "Verdana", "Geneva", "Tahoma", "sans-serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
