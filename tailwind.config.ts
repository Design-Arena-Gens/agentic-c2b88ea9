import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2947a9",
          light: "#4f66cf",
          dark: "#1c2f6f"
        },
        accent: "#f5a623"
      }
    }
  },
  plugins: []
};

export default config;
