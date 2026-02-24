import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#f97316",
          dark: "#ea580c",
          red: "#c2410c",
        },
        "bg-nav": "#0a0a0a",
        "bg-base": "#050508",
      },
      boxShadow: {
        "accent": "0 0 20px rgba(249, 115, 22, 0.4)",
        "accent-lg": "0 0 28px rgba(249, 115, 22, 0.5)",
        "underline-glow": "0 0 14px rgba(249, 115, 22, 0.55)",
      },
      transitionDuration: {
        btn: "250ms",
      },
    },
  },
  plugins: [],
};
export default config;
