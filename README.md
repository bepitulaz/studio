# Chloe &amp; Matt — Studio Foundation

The shared engineering foundation for **Chloe &amp; Matt**, an AI-native product design studio.
Every product we build starts from this monorepo so infrastructure, tooling, and the design system
are built once and compound across products.

**Live:** the `@studio/web` "hello studio" page deploys to GitHub Pages on every push to `main`.
The URL is printed in the **Deploy** workflow summary and on the `github-pages` environment.

## Stack

| Concern       | Choice                                        |
| ------------- | --------------------------------------------- |
| Language      | TypeScript                                    |
| Web framework | Next.js (App Router, static export)           |
| Styling       | Tailwind CSS (shared preset in `@studio/ui`)  |
| Monorepo      | pnpm workspaces + Turborepo                   |
| Linting       | ESLint (per-package) + Prettier               |
| Tests         | Vitest + Testing Library                      |
| CI            | GitHub Actions (format · lint · test · build) |
| Hosting       | GitHub Pages, preview via Actions             |

Why a monorepo: the studio ships many products. A shared `packages/ui` design system and shared
tooling mean each new product starts ahead instead of re-litigating setup.

## Layout

```
.
├── apps/
│   └── studio/        # @studio/web — the studio site (Next.js, static export)
├── packages/
│   ├── ui/            # @studio/ui — shared design system: Tailwind preset + React components
│   └── tsconfig/      # @studio/tsconfig — shared TypeScript base configs
├── .github/workflows/ # ci.yml (verify) + deploy.yml (Pages)
├── turbo.json         # task pipeline
└── pnpm-workspace.yaml
```

## Prerequisites

- Node.js **>= 22**
- pnpm **11** (`corepack enable` will provide it)

## Commands

Run from the repo root; Turborepo fans each task out across the workspace.

```bash
pnpm install          # install everything
pnpm dev              # run the studio app locally at http://localhost:3000
pnpm lint             # ESLint across all packages
pnpm test             # Vitest across all packages
pnpm build            # production build + static export (apps/studio/out)
pnpm format           # Prettier write
pnpm format:check     # Prettier check (runs in CI)
```

Work on a single package with pnpm filters, e.g. `pnpm --filter @studio/web dev`.

## Using the design system

Import shared components and the Tailwind preset from `@studio/ui`:

```tsx
import { Button } from "@studio/ui";

<Button>Start a product</Button>
<Button variant="secondary">Read the docs</Button>;
```

```ts
// tailwind.config.ts
import preset from "@studio/ui/tailwind-preset";
export default { presets: [preset], content: ["./src/**/*.{ts,tsx}"] };
```

## CI

`.github/workflows/ci.yml` runs on every push and PR to `main`: `format:check → lint → test → build`.
A green check is required before merge.

## Deploy

`.github/workflows/deploy.yml` builds the static export and publishes it to **GitHub Pages** on every
push to `main` (and via manual `workflow_dispatch`). The base path is injected automatically from the
Pages configuration, so the site works at a project subpath.

One-time repo setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### Preview deployments — next step

GitHub Pages gives us a single live URL. For true **per-PR preview deploys** (a unique URL for every
pull request), the studio standard should be **Vercel**. That needs a studio Vercel account, which is
an outward-facing setup decision — tracked as a follow-up for Chloe to approve before wiring in.

## Adding a new product

1. `apps/<product>` — a new Next.js app that depends on `@studio/ui`.
2. Reuse `@studio/tsconfig` and the Tailwind preset; add product-specific tokens as needed.
3. It's automatically picked up by `pnpm-workspace.yaml`, Turborepo, and CI.
