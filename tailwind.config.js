/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF7F2",
        ink: "#16213A",
        muted: "#5B6472",
        teal: {
          DEFAULT: "#2F6F5E",
          light: "#E7F0EC",
          dark: "#1F4F42",
        },
        rust: {
          DEFAULT: "#B54B27",
          dark: "#8F3A1D",
        },
        line: "#E4DFD5",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      maxWidth: {
        content: "1120px",
      },
    },
  },
  plugins: [],
};
