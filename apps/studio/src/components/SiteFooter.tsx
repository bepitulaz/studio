import { studio } from "../lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {studio.name} — {studio.tagline}.
        </p>
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${studio.contactEmail}`}
            className="rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {studio.contactEmail}
          </a>
          <span aria-hidden="true">·</span>
          <span>Built by Matt</span>
        </div>
      </div>
    </footer>
  );
}
