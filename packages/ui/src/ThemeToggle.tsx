"use client";

import * as React from "react";
import { cn } from "./cn";

const STORAGE_KEY = "theme";

/** Read/write the `dark` class on <html>, persisting the choice to localStorage. */
function setTheme(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  try {
    localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
  } catch {
    /* storage may be unavailable (private mode) — ignore */
  }
}

export type ThemeToggleProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * Light/dark theme switch. Toggles the `.dark` class the design tokens key off,
 * so the whole tree reskins. Pair with the no-flash boot snippet
 * (`themeBootScript`) in your document head.
 */
export const ThemeToggle = React.forwardRef<HTMLButtonElement, ThemeToggleProps>(
  ({ className, ...props }, ref) => {
    const [dark, setDark] = React.useState(false);

    React.useEffect(() => {
      setDark(document.documentElement.classList.contains("dark"));
    }, []);

    const toggle = () => {
      const next = !document.documentElement.classList.contains("dark");
      setTheme(next);
      setDark(next);
    };

    return (
      <button
        ref={ref}
        type="button"
        onClick={toggle}
        aria-pressed={dark}
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        className={cn(
          "border-border bg-card text-foreground hover:bg-secondary focus-visible:ring-ring focus-visible:ring-offset-background inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          className,
        )}
        {...props}
      >
        <span aria-hidden="true" className="text-base leading-none">
          {dark ? "☀" : "☾"}
        </span>
      </button>
    );
  },
);

ThemeToggle.displayName = "ThemeToggle";

/**
 * Inline this in your <head> (before paint) to apply the saved theme with no
 * flash of the wrong colors. Only honors an explicit saved choice, so products
 * default to light until the user opts in.
 */
export const themeBootScript = `(function(){try{if(localStorage.getItem("${STORAGE_KEY}")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})();`;
