//tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        lightText: "#ffffffff",
        darkText: "#000000ff",
        lightBg: "#f9fafb",
        darkBg: "#0f172a",
        primary: "#b1a693",
        primaryHover: "rgba(203, 213, 225, 0.77)",
        grayText: "#64748b",
        grayTextDark: "#94a3b8",
      },
      boxShadow: {
        navbar: "0 2px 4px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.1)",
        navbarDark:
          "0 2px 4px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.4)",
      },
      transitionProperty: {
        "navbar-opacity": "opacity, transform",
      },
      transitionDuration: {
        navbar: "300ms",
      },
    },
  },
  plugins: [],
};
