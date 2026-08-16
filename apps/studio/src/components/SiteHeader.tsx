import Link from "next/link";
import { buttonClasses } from "@studio/ui";
import { nav, studio } from "../lib/content";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className={`rounded-md text-sm font-semibold tracking-tight ${focusRing}`}>
          {studio.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 sm:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/gallery"
            className={`rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
          >
            Design system
          </Link>
        </nav>

        <a href={`mailto:${studio.contactEmail}`} className={buttonClasses("primary", "px-4 py-2")}>
          Start a project
        </a>
      </div>
    </header>
  );
}
