import { Button } from "@studio/ui";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 px-6 text-center">
      <span className="rounded-full border border-ink/10 bg-canvas-soft px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-ink/60">
        Studio foundation · online
      </span>

      <h1 className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl">
        Hello, studio.
      </h1>

      <p className="max-w-xl text-balance text-lg text-ink/70">
        This is the shared engineering foundation for <strong>Chloe &amp; Matt</strong> — a
        TypeScript + Next.js + Tailwind monorepo with a reusable design system, CI, and preview
        deploys. Every product we build starts here.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button>Start a product</Button>
        <Button variant="secondary">Read the docs</Button>
      </div>

      <footer className="pt-8 text-sm text-ink/40">
        Built by Matt · Founding Product Engineer
      </footer>
    </main>
  );
}
