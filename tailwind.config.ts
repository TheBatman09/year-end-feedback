import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx", "./lib/**/*.ts"],
  theme: {
    extend: {
      colors: { brand: "#3a43b5", tint: "#ebebf7" },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
    },
  },
} satisfies Config;
