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
        background: "var(--background)",
        foreground: "var(--foreground)",
        cream: {
          50: "#FDFCFB",
          100: "#FBF9F5",
          200: "#F5F0E6",
          300: "#EBE2D3",
          400: "#DECDB6",
        },
        forest: {
          50: "#EDF3F0",
          100: "#D6E4DC",
          400: "#496355",
          500: "#2C3E35",
          800: "#1E2C25",
          900: "#131C18",
        },
        gold: {
          50: "#FDFBF2",
          100: "#FAF3D4",
          400: "#E3C45F",
          500: "#D4AF37",
          600: "#B89226",
          800: "#755B14",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 40px -15px rgba(44, 62, 53, 0.07)",
        glow: "0 0 25px -5px rgba(212, 175, 55, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
