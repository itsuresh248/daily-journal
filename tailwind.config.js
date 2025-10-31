/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#019863",
        "background-light": "#f5f8f7",
        "background-dark": "#0f231c",
        "card-light": "#ffffff",
        "card-dark": "#1c271f",
        "text-light": "#495057",
        "text-dark": "#e0e0e0",
        "text-muted-light": "#6c757d",
        "text-muted-dark": "#9db9a6",
        "border-light": "#dee2e6",
        "border-dark": "#3b5443",
        secondary: "#FFD54F",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
}