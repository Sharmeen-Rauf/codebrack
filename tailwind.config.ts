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
        bemhex: {
          orange: "#f97316",
          "orange-glow": "rgba(249, 115, 22, 0.5)",
        },
      },
    },
  },
  plugins: [],
};
export default config;
