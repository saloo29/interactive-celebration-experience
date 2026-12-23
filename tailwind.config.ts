import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        wine: "#722525",
        paper: "#F2E9DF",
        champagne: "#D4B68C",
        ink: "#211918",
        rosewood: "#A66B65",
      },
      fontFamily: {
        editorial: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["DM Sans", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
