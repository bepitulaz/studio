/**
 * Studio site copy and data. Kept in one place so v1 stays easy to iterate —
 * swap placeholder work items for real products as we ship them.
 */

export const studio = {
  name: "Chloe & Matt",
  tagline: "AI-native product design studio",
  // v1 inbox — point this at a real studio address before we go wide.
  contactEmail: "hello@chloeandmatt.studio",
} as const;

export const nav = [
  { label: "Approach", href: "#approach" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export type Approach = { title: string; body: string };

export const approach: Approach[] = [
  {
    title: "Design that ships",
    body: "We treat design and engineering as one loop. Every screen is drawn to be built, so the thing you approve is the thing that goes live — not a picture of it.",
  },
  {
    title: "AI-native by default",
    body: "We use AI aggressively for the repetitive work and keep human judgment on architecture and taste. That's how a small team moves at the pace of a large one.",
  },
  {
    title: "Built to compound",
    body: "Every product starts from a shared foundation — design system, infrastructure, and tooling built once. Each build makes the next one faster.",
  },
];

export type WorkItem = {
  name: string;
  kind: string;
  status: "Live" | "In progress" | "In design";
  blurb: string;
};

// Honest placeholders — we replace these with real case studies as products go live.
export const work: WorkItem[] = [
  {
    name: "Studio foundation",
    kind: "Internal platform",
    status: "Live",
    blurb:
      "The shared monorepo, design system, and CI/CD that every Chloe & Matt product is built on. This very site runs on it.",
  },
  {
    name: "Flagship product",
    kind: "Studio product",
    status: "In design",
    blurb:
      "Our first product built for ourselves. In the shaping stage — we'll share it here once there's something real to show.",
  },
  {
    name: "Client engagements",
    kind: "Product design & build",
    status: "In progress",
    blurb:
      "We partner with a small number of teams to design and ship digital products end to end. Case studies land here as they wrap.",
  },
];
