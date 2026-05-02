import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0b2f57",
        blue: "#135f9f",
        teal: "#0f9d9a",
        ink: "#17212b",
        cloud: "#f3f7fa",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(11, 47, 87, 0.14)",
      },
    },
  },
  plugins: [],
} satisfies Config;
