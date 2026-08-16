import type { Metadata } from "next";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Container,
  Input,
  Label,
  Navbar,
  NavLink,
  Stack,
  ThemeToggle,
  themeBootScript,
} from "@studio/ui";

export const metadata: Metadata = {
  title: "Design system — Chloe & Matt",
  description:
    "The Chloe & Matt design-system gallery: tokens (light + dark) and the accessible core components every studio product is built from.",
};

const colorTokens = [
  { name: "background", swatch: "bg-background", ring: true },
  { name: "foreground", swatch: "bg-foreground" },
  { name: "card", swatch: "bg-card", ring: true },
  { name: "muted", swatch: "bg-muted" },
  { name: "primary", swatch: "bg-primary" },
  { name: "secondary", swatch: "bg-secondary" },
  { name: "accent", swatch: "bg-accent" },
  { name: "success", swatch: "bg-success" },
  { name: "destructive", swatch: "bg-destructive" },
  { name: "border", swatch: "bg-border" },
];

const radii = [
  { name: "sm", cls: "rounded-sm" },
  { name: "md", cls: "rounded-md" },
  { name: "lg", cls: "rounded-lg" },
  { name: "full", cls: "rounded-full" },
];

const shadows = [
  { name: "sm", cls: "shadow-sm" },
  { name: "DEFAULT", cls: "shadow" },
  { name: "md", cls: "shadow-md" },
  { name: "lg", cls: "shadow-lg" },
];

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="scroll-mt-24 border-t border-border py-14"
    >
      <h2 id={`${id}-h`} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {description ? <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function GalleryPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />

      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <Container className="flex h-16 items-center justify-between">
          <a href="./" className="text-sm font-semibold tracking-tight">
            Chloe &amp; Matt
            <span className="text-muted-foreground"> · Design system</span>
          </a>
          <Stack direction="row" gap="sm" align="center">
            <Navbar label="Design system sections" className="hidden gap-6 sm:flex">
              <NavLink href="#tokens">Tokens</NavLink>
              <NavLink href="#components">Components</NavLink>
            </Navbar>
            <ThemeToggle />
          </Stack>
        </Container>
      </header>

      <main>
        <Container className="pb-24">
          {/* Intro */}
          <section className="py-16">
            <Badge variant="accent">@studio/ui</Badge>
            <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              The studio design system
            </h1>
            <p className="mt-5 max-w-2xl text-balance text-lg text-muted-foreground">
              Tokens and accessible components built once and reused across every Chloe &amp; Matt
              product. Everything on this page is imported from <code>@studio/ui</code>. Toggle the
              theme in the top-right — every token below is theme-aware.
            </p>
          </section>

          {/* TOKENS */}
          <Section
            id="tokens"
            title="Color tokens"
            description="Semantic colors resolve from CSS variables, so a single `.dark` class reskins the whole tree. Opacity modifiers (e.g. accent/10) still work."
          >
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {colorTokens.map((t) => (
                <div key={t.name} className="flex flex-col gap-2">
                  <div
                    className={`h-16 w-full rounded-md ${t.swatch} ${
                      t.ring ? "ring-1 ring-inset ring-border" : ""
                    }`}
                  />
                  <code className="text-xs text-muted-foreground">{t.name}</code>
                </div>
              ))}
            </div>
          </Section>

          <Section id="typography" title="Typography">
            <Stack gap="sm">
              <p className="text-4xl font-semibold tracking-tight">Display · 4xl semibold</p>
              <p className="text-2xl font-semibold tracking-tight">Heading · 2xl semibold</p>
              <p className="text-lg">Lead · lg</p>
              <p className="text-base">
                Body · base — the quick brown fox jumps over the lazy dog.
              </p>
              <p className="text-sm text-muted-foreground">Muted · sm — supporting copy.</p>
              <p className="font-mono text-sm">Mono · code and data</p>
            </Stack>
          </Section>

          <Section id="radius-shadow" title="Radius & elevation">
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <p className="mb-4 text-sm font-medium">Radius</p>
                <Stack direction="row" gap="md" wrap>
                  {radii.map((r) => (
                    <div key={r.name} className="flex flex-col items-center gap-2">
                      <div className={`h-16 w-16 bg-secondary ${r.cls}`} />
                      <code className="text-xs text-muted-foreground">{r.name}</code>
                    </div>
                  ))}
                </Stack>
              </div>
              <div>
                <p className="mb-4 text-sm font-medium">Shadow</p>
                <Stack direction="row" gap="lg" wrap>
                  {shadows.map((s) => (
                    <div key={s.name} className="flex flex-col items-center gap-2">
                      <div className={`h-16 w-16 rounded-lg bg-card ${s.cls}`} />
                      <code className="text-xs text-muted-foreground">{s.name}</code>
                    </div>
                  ))}
                </Stack>
              </div>
            </div>
          </Section>

          {/* COMPONENTS */}
          <Section
            id="components"
            title="Buttons"
            description="Four variants across three sizes, with a visible focus ring and disabled state."
          >
            <Stack gap="lg">
              <Stack direction="row" gap="sm" align="center" wrap>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button disabled>Disabled</Button>
              </Stack>
              <Stack direction="row" gap="sm" align="center" wrap>
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </Stack>
            </Stack>
          </Section>

          <Section
            id="forms"
            title="Inputs"
            description="Labelled, themeable, with an invalid state."
          >
            <div className="grid max-w-xl gap-6 sm:grid-cols-2">
              <Stack gap="xs">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Ada Lovelace" />
              </Stack>
              <Stack gap="xs">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" aria-invalid placeholder="not-an-email" />
                <span className="text-xs text-destructive">Enter a valid email address.</span>
              </Stack>
            </div>
          </Section>

          <Section id="cards" title="Cards & badges">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <Stack direction="row" justify="between" align="center">
                    <CardTitle>Studio foundation</CardTitle>
                    <Badge variant="success">Live</Badge>
                  </Stack>
                  <CardDescription>Shared monorepo, tokens, and CI/CD.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Every product starts from this base, so each build makes the next one faster.
                </CardContent>
                <CardFooter>
                  <Button size="sm">Open</Button>
                  <Button size="sm" variant="secondary">
                    Docs
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <Stack direction="row" justify="between" align="center">
                    <CardTitle>Flagship product</CardTitle>
                    <Badge variant="accent">In design</Badge>
                  </Stack>
                  <CardDescription>Our first product for ourselves.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  In the shaping stage — we&rsquo;ll share it once there&rsquo;s something real.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Badges</CardTitle>
                  <CardDescription>Status and label pills.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Stack direction="row" gap="sm" wrap>
                    <Badge>Neutral</Badge>
                    <Badge variant="accent">Accent</Badge>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="destructive">Error</Badge>
                    <Badge variant="outline">Outline</Badge>
                  </Stack>
                </CardContent>
              </Card>
            </div>
          </Section>
        </Container>
      </main>
    </>
  );
}
