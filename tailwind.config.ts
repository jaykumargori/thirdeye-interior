import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10100f",
        charcoal: "#191816",
        ivory: "#f5efe4",
        linen: "#e7d8c4",
        copper: "#b8763f",
        gold: "#c7a35b",
        sage: "#66705d"
      },
      fontFamily: {
        serif: ["Playfair Display", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "Poppins", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(199, 163, 91, 0.22)",
        soft: "0 18px 60px rgba(16, 16, 15, 0.16)"
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 20% 10%, rgba(199,163,91,.12), transparent 24rem), radial-gradient(circle at 85% 35%, rgba(102,112,93,.16), transparent 22rem)"
      }
    }
  },
  plugins: []
};

export default config;
