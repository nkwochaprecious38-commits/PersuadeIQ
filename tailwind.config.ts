import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { navy: "#1A1A2E", brand: "#D92B2B", teal: "#0A8F8F", blue: "#3164FF", ink: "#262626", mute: "#595959", wash: "#F5F7FF", panel: "#F4F4F2" },
      fontFamily: { sans: ["Roboto", "Helvetica Neue", "Arial", "sans-serif"], mono: ["Roboto Mono", "monospace"], hand: ["Caveat", "cursive"] },
      boxShadow: { pill: "0 8px 30px rgba(26,26,46,.12)", card: "0 1px 2px rgba(0,0,0,.04), 0 12px 40px rgba(26,26,46,.08)" },
    },
  },
  plugins: [],
} satisfies Config;
