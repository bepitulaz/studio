import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

/**
 * Chloe & Matt shared design-system tokens.
 *
 * The single source of truth. Every studio product extends this preset, so
 * brand tokens stay consistent and theming (light + dark) works everywhere for
 * free — no per-app CSS wiring required.
 *
 * Colors are declared as HSL channel triplets in CSS custom properties and
 * consumed via `hsl(var(--token) / <alpha-value>)`. That means Tailwind opacity
 * modifiers keep working (`bg-primary/50`) *and* a single class toggle
 * (`.dark` on <html>) reskins the whole tree.
 */

const light = {
  "--background": "40 33% 98%", // warm off-white canvas
  "--foreground": "240 15% 6%", // near-black ink
  "--card": "0 0% 100%",
  "--card-foreground": "240 15% 6%",
  "--muted": "43 24% 93%",
  "--muted-foreground": "240 6% 40%",
  "--primary": "240 15% 8%",
  "--primary-foreground": "40 33% 98%",
  "--secondary": "43 24% 93%",
  "--secondary-foreground": "240 15% 8%",
  "--accent": "240 60% 60%", // studio indigo
  "--accent-foreground": "0 0% 100%",
  "--destructive": "0 72% 48%",
  "--destructive-foreground": "0 0% 100%",
  "--success": "152 56% 34%",
  "--success-foreground": "0 0% 100%",
  "--border": "40 12% 87%",
  "--input": "40 12% 82%",
  "--ring": "240 60% 60%",
  "--shadow-color": "240 30% 12%",
};

const dark = {
  "--background": "240 15% 6%",
  "--foreground": "40 33% 96%",
  "--card": "240 14% 9%",
  "--card-foreground": "40 33% 96%",
  "--muted": "240 10% 15%",
  "--muted-foreground": "40 8% 64%",
  "--primary": "40 33% 96%",
  "--primary-foreground": "240 15% 8%",
  "--secondary": "240 10% 16%",
  "--secondary-foreground": "40 33% 96%",
  "--accent": "245 78% 70%",
  "--accent-foreground": "240 15% 8%",
  "--destructive": "0 62% 52%",
  "--destructive-foreground": "0 0% 100%",
  "--success": "152 46% 46%",
  "--success-foreground": "240 15% 8%",
  "--border": "240 10% 20%",
  "--input": "240 10% 24%",
  "--ring": "245 78% 70%",
  "--shadow-color": "240 60% 2%",
};

const color = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

const preset: Omit<Config, "content"> = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: color("background"),
        foreground: color("foreground"),
        card: {
          DEFAULT: color("card"),
          foreground: color("card-foreground"),
        },
        muted: {
          DEFAULT: color("muted"),
          foreground: color("muted-foreground"),
        },
        primary: {
          DEFAULT: color("primary"),
          foreground: color("primary-foreground"),
        },
        secondary: {
          DEFAULT: color("secondary"),
          foreground: color("secondary-foreground"),
        },
        accent: {
          DEFAULT: color("accent"),
          foreground: color("accent-foreground"),
        },
        destructive: {
          DEFAULT: color("destructive"),
          foreground: color("destructive-foreground"),
        },
        success: {
          DEFAULT: color("success"),
          foreground: color("success-foreground"),
        },
        border: color("border"),
        input: color("input"),
        ring: color("ring"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        sm: "0 1px 2px 0 hsl(var(--shadow-color) / 0.06)",
        DEFAULT:
          "0 1px 3px 0 hsl(var(--shadow-color) / 0.1), 0 1px 2px -1px hsl(var(--shadow-color) / 0.1)",
        md: "0 4px 12px -2px hsl(var(--shadow-color) / 0.12), 0 2px 6px -2px hsl(var(--shadow-color) / 0.08)",
        lg: "0 12px 32px -8px hsl(var(--shadow-color) / 0.18), 0 4px 12px -4px hsl(var(--shadow-color) / 0.1)",
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ":root": { ...light, "--radius": "0.875rem" },
        ".dark": dark,
        "*": { borderColor: "hsl(var(--border))" },
        body: {
          backgroundColor: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
        },
      });
    }),
  ],
};

export default preset;
