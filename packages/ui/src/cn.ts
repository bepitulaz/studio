/** Tiny classname joiner — filters falsy values, no runtime deps. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
