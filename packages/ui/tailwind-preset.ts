import type { Config } from "tailwindcss";

/**
 * Chloe & Matt shared Tailwind preset.
 * Every product extends this so brand tokens stay consistent across the studio.
 */
const preset: Omit<Config, "content"> = {
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0b0b0f",
          soft: "#1a1a22",
        },
        canvas: {
          DEFAULT: "#faf9f6",
          soft: "#f2f0ea",
        },
        accent: {
          DEFAULT: "#5b5bd6",
          soft: "#7c7cf0",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};

export default preset;
