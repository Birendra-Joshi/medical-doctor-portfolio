import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          50: "#f8fafb",
          100: "#f0f4f8",
          200: "#e1e8f0",
          300: "#cad5e0",
          400: "#8fa6ba",
          500: "#5a7a94",
          600: "#3d5470",
          700: "#2d3e52",
          800: "#1a2635",
          900: "#0f1621",
        },
        teal: {
          50: "#f0fdfb",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#134e4a",
          900: "#0f3f3b",
        },
      },
      typography: {
        DEFAULT: {
          css: {
            color: "rgb(42, 54, 71)",
            a: {
              color: "rgb(13, 148, 136)",
              "&:hover": {
                color: "rgb(15, 118, 110)",
              },
            },
          },
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
