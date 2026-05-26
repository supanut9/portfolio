# portfolio

Personal portfolio for Supanut Tansorajprasert — built with **Astro + Tailwind CSS v4** and shadcn-style primitives.

Designed in Claude Design (the "portfolio-v2" direction) and ported to a real Astro codebase here.

## Stack

- **Astro 5** (`astro:content` v2 collections for the blog)
- **Tailwind CSS 4** via `@tailwindcss/vite`
- **MDX** support via `@astrojs/mdx`
- **shadcn-style** primitives (Button, Badge, Card) expressed as utility classes — no React island required for the static pages

## Project layout

```
portfolio/
├── astro.config.mjs
├── package.json
├── src/
│   ├── components/        # Astro components: hero, sections, cards, visuals
│   │   └── visuals/       # Per-project schematic illustrations
│   ├── content/
│   │   └── posts/         # Blog posts as Markdown (.md) — Astro content collection
│   ├── content.config.ts  # Collection schema (frontmatter validation with zod)
│   ├── data/
│   │   └── profile.ts     # Profile + projects + platform-note data
│   ├── layouts/
│   │   └── Base.astro     # HTML shell, theme bootstrap, fonts, global scripts
│   ├── pages/
│   │   ├── index.astro            # Home (hero, work, writing, stack, about, contact)
│   │   ├── writing/index.astro    # All posts list
│   │   ├── writing/[...slug].astro# Per-post page (renders MD with Astro's `render()`)
│   │   └── projects/[id].astro    # Per-project case study
│   └── styles/global.css  # Tailwind import + design tokens + global CSS
```

## Blog: how the .md flow works

1. Drop a Markdown file into `src/content/posts/`:

   ```md
   ---
   title: "OAuth 2.0 across three business units"
   date: 2025-11-12
   reading: "8 min"
   category: "Architecture"
   excerpt: "Ten client apps, three brands, one consent surface…"
   tags: ["oauth", "auth", "platform"]
   ---

   ## The shape of the problem

   The OnDemand group runs three sister brands…
   ```

2. `src/content.config.ts` validates the frontmatter against a zod schema (you'll see a build-time error if a field is missing).

3. `getCollection("posts")` returns every post. The home page renders the latest 3, `/writing` lists them all, and `/writing/[...slug]` renders each one through Astro's `render(entry)` → `<Content />` API.

The slug comes from the filename — `oauth-across-bus.md` becomes `/writing/oauth-across-bus`. No extra config needed.

## Local development

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output to dist/
pnpm preview
```

Astro's AI guide: https://docs.astro.build/en/guides/build-with-ai/

## Design source

The design was iterated in Claude Design (claude.ai/design) — the final exported bundle lives at `/tmp/portfolio-design/extracted/portfolio/` (HTML/JSX prototypes). This Astro implementation matches the **portfolio-v2.html** direction: light/dark theme toggle, drifting purple orbs behind the hero, Instrument Serif italic accents, per-project schematic visuals.
