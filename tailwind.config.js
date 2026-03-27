/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#2dd4bf", // Teal 400
        "primary-container": "#0d9488", // Teal 600
        "on-primary": "#042f2e", // Teal 900
        "on-primary-fixed": "#134e4a", // Teal 900
        "secondary": "#fbbf24", // Amber 400
        "secondary-container": "#d97706", // Amber 600
        "surface": "#0f172a", // Slate 900
        "surface-container": "#1e293b", // Slate 800
        "surface-container-low": "#1e293b",
        "surface-container-high": "#334155", // Slate 700
        "surface-container-highest": "#475569", // Slate 600
        "surface-container-lowest": "#020617", // Slate 950
        "surface-bright": "#475569",
        "on-surface": "#f8fafc", // Slate 50
        "on-surface-variant": "#cbd5e1", // Slate 300
        "outline": "#94a3b8", // Slate 400
        "outline-variant": "#475569", // Slate 600
        "error": "#f87171", // Red 400
        "background": "#0f172a", // Slate 900
        "tertiary": "#818cf8", // Indigo 400
        "tertiary-container": "#4f46e5", // Indigo 600
      },
      fontFamily: {
        headline: ["Oswald", "sans-serif"],
        body: ["Roboto", "sans-serif"],
        label: ["Roboto", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0",
        sm: "0",
        md: "0",
        lg: "0",
        xl: "0",
        "2xl": "0",
        "3xl": "0",
        full: "0",
      },
    },
  },
  plugins: [],
}
