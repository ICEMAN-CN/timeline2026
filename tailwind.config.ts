import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background))",
        foreground: "rgb(var(--foreground))",
        card: {
          DEFAULT: "rgb(var(--card))",
          foreground: "rgb(var(--card-foreground))",
        },
        border: "rgb(var(--border))",
        primary: {
          DEFAULT: "rgb(var(--primary))",
          light: "#60A5FA",
          dark: "#1D4ED8",
          foreground: "rgb(var(--primary-foreground))",
        },
        accent: {
          DEFAULT: "#EF4444",
          light: "#F87171",
        },
        success: "#10B981",
      },
      borderRadius: {
        card: "16px",
        modal: "24px",
        "filter-tab": "20px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0, 0, 0, 0.1)",
        "card-hover": "0 10px 25px rgba(0, 0, 0, 0.15)",
        modal: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        dropdown: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
      },
      transitionDuration: {
        "150": "150ms",
        "200": "200ms",
        "300": "300ms",
        "500": "500ms",
      },
    },
  },
  plugins: [],
};
export default config;
