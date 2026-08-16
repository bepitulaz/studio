import { buttonClasses } from "@studio/ui";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { approach, studio, work } from "../lib/content";

const statusStyles: Record<string, string> = {
  Live: "bg-accent/10 text-accent",
  "In progress": "bg-muted text-muted-foreground",
  "In design": "bg-secondary text-secondary-foreground",
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        {/* Hero */}
        <section
          id="top"
          className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pb-28 sm:pt-28"
          aria-labelledby="hero-heading"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            {studio.tagline}
          </p>
          <h1
            id="hero-heading"
            className="mt-5 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl"
          >
            We design and build digital products — fast, at a premium bar.
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">
            {studio.name} is a small, AI-native product design studio. We pair product design with
            modern engineering to ship real software — for clients, and for products we build
            ourselves.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" className={buttonClasses("primary")}>
              Start a project
            </a>
            <a href="#work" className={buttonClasses("secondary")}>
              See our work
            </a>
          </div>
        </section>

        {/* Approach */}
        <section
          id="approach"
          className="border-t border-border bg-muted"
          aria-labelledby="approach-heading"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
            <h2 id="approach-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              How we work
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {approach.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-border bg-card p-6 shadow-sm"
                >
                  <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Work / Portfolio */}
        <section id="work" className="border-t border-border" aria-labelledby="work-heading">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
            <div className="max-w-2xl">
              <h2 id="work-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Work
              </h2>
              <p className="mt-3 text-muted-foreground">
                We&rsquo;re early. Here&rsquo;s what we&rsquo;re building now — this section fills
                in with real case studies as products ship.
              </p>
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {work.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                      {item.kind}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[item.status] ?? "bg-muted text-muted-foreground"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-card-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.blurb}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-border bg-primary text-primary-foreground"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <div className="max-w-2xl">
              <h2
                id="contact-heading"
                className="text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Have a product to build?
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-primary-foreground/70">
                Tell us what you&rsquo;re working on and where you&rsquo;d like it to go. We reply
                to every serious inquiry.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${studio.contactEmail}?subject=Project%20inquiry`}
                  className="inline-flex items-center justify-center rounded-lg bg-primary-foreground px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  Email us
                </a>
                <a
                  href={`mailto:${studio.contactEmail}`}
                  className="rounded-md text-sm text-primary-foreground/80 underline underline-offset-4 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  {studio.contactEmail}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
