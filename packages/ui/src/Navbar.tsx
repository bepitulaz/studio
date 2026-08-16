import * as React from "react";
import { cn } from "./cn";

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  /** Accessible name for the navigation landmark. Required for a11y. */
  label: string;
}

/**
 * Navigation landmark. Renders a labelled <nav> so screen-reader users can jump
 * to it; compose links with <NavLink> or any anchors inside.
 */
export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ label, className, children, ...props }, ref) => (
    <nav
      ref={ref}
      aria-label={label}
      className={cn("flex items-center gap-6", className)}
      {...props}
    >
      {children}
    </nav>
  ),
);
Navbar.displayName = "Navbar";

export interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean;
}

/** Text nav link with the studio's focus + active styling. */
export const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ active = false, className, ...props }, ref) => (
    <a
      ref={ref}
      aria-current={active ? "page" : undefined}
      className={cn(
        "focus-visible:ring-ring focus-visible:ring-offset-background rounded-md text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        active ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground",
        className,
      )}
      {...props}
    />
  ),
);
NavLink.displayName = "NavLink";
