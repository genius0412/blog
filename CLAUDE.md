# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **yarn** (see `yarn.lock`).

- `yarn dev` — run the dev server (http://localhost:3000)
- `yarn build` — production build; statically generates portfolio detail routes and blog posts
- `yarn start` — serve the production build
- `yarn lint` — Next.js / ESLint (config extends `next/core-web-vitals`)

- `yarn resume` — rebuild the résumé PDF (refreshes DSIM's counts, enforces one page, copies to `public/`)
- `yarn check-facts` — print what public sources say about the facts here (FTCScout, YouTube, Codeforces, arXiv, links)

There is no test suite. To type-check in isolation, `npx tsc --noEmit` — but note `tsconfig.json` includes `.next/types/**`, so stale generated types from a previous build can produce phantom errors; `rm -rf .next` first for a clean signal on source only.

## Environment

The **blog** half requires an **Upstash Redis** connection. `Redis.fromEnv()` reads `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` from the environment (put them in `.env`, which is gitignored). The blog pages read Redis **at build time** (for static generation), so `yarn build` fails without these vars — even though the rest of the site (home, portfolio, detail, resume) builds fine without them. On Vercel the vars are set.

## When Dohun shares news about themselves

Anything Dohun says about what they've done (an award, a result, a role that started or ended) is a request to update **both the website and the résumé**, everywhere it appears. Follow `docs/keeping-current.md`: it maps each fact to its files and sets the ordering rules. It also covers the weekly check for news.

## Architecture

Dohun Kim's personal site — a warm, holistic profile (overview → depth) plus a blog. **Next.js 14 App Router** + TypeScript + TailwindCSS, deployed on Vercel. The `@/*` import alias maps to `./src/*`. The full intent is in `docs/overhaul-spec.md` — read it before making structural changes.

Light-only, warm theme. Design tokens (palette `bg`/`surface`/`border`/`ink`/`muted`/`accent`, `font-serif` Fraunces / `font-sans` Inter, `shadow-soft`/`shadow-lift`) live in `tailwind.config.ts`; fonts are wired via `next/font` in `src/app/layout.tsx`. Motion is **Framer Motion, used subtly** and must respect `prefers-reduced-motion` — always go through `src/components/motion/FadeIn.tsx` rather than calling `motion.*` directly in pages. FadeIn renders the same element on server and client and handles reduced motion in CSS (`[data-fade]` in `globals.css`); don't reintroduce a `useReducedMotion()` branch that renders a different element, because the server's inline `opacity: 0` survives hydration and hides the content.

### Content data module (single source of truth)

`src/content/data.ts` holds every portfolio item's **facts** as typed data (`PortfolioItem`, `Profile`). Home (`app/page.tsx`) and Portfolio (`app/portfolio/page.tsx`) render entirely from it — nothing is hardcoded in JSX. Adding/editing an item is a data edit. Items are grouped by `category` (8 categories in `categoryMeta`) and sorted newest-first via `byNewest`: ongoing and undated items lead, and ties keep the order in `items`.

### The detail layer (overview → depth) — the subtle part

Long-form prose lives in **MDX files** under `src/content/{research,projects,robotics}/<slug>.mdx` with the frontmatter schema in `src/content/mdx.ts` (`DetailMeta`). The folder is the route **group**; the filename is the **slug**.

- **Tier falls out of the data — there is no tier flag.** An item is **deep** (gets a card + "read more →" + a detail page) **iff** an MDX file with a matching `id` exists. Otherwise it's **rich** (card, has description/links) or **line** (bare row). This logic lives in `src/components/PortfolioItemView.tsx`. Dropping in a new MDX file silently promotes an item; **never** render an empty/padded detail page.
- `src/content/mdx.ts` is the **server-only** registry/loader (uses `fs` — only import from server components): `hasDetail(id)`, `detailHref(id)`, `loadDetail(group, slug)`, `detailParamsForGroup(group)`. MDX bodies are rendered with `markdown-to-jsx` (no MDX build step), parsed with `gray-matter`.
- **Each detail item has two routes** (Next.js parallel + intercepting routes):
  - Standalone page: `app/<group>/[slug]/page.tsx` → renders `DetailStandalone`. Shown on direct visit/refresh/new tab.
  - Intercepted modal: `app/@modal/(.)<group>/[slug]/page.tsx` → renders `DetailModalBody` (wraps `DetailContent` in `Modal`). Shown on in-site `<Link>` navigation.
  - The `@modal` parallel slot is declared in `app/layout.tsx` (the `modal` prop) with `app/@modal/default.tsx` returning `null`. `Modal` closes via ✕/backdrop/Esc by calling `router.back()`, so the URL restores.
  - **Both URLs are shareable.** Render order on a detail page (title+date → description → role → links → body → people → log) is enforced in `src/components/DetailContent.tsx`.

So a deep item exists in **three** places that must stay consistent: a `PortfolioItem` in `data.ts` (id), an `.mdx` file (same id, under one of the three groups), and — only if you add a new group — new route folders. The current groups are `research`, `projects`, `robotics` (note: a CAD item can be `category: "robotics"` in the data but live under the `projects/` route group; route group ≠ portfolio category).

### Blog (`/blog`) — Markdown + Redis views/likes

Separate from the portfolio/detail system. Posts are Markdown in `src/posts/*.md` (the **content** folder; the route folder is `app/blog`). **Adding a post = dropping a new `.md` file there.**

- `src/components/getPostMetadata.ts` / `getPostContent.ts` — `fs`-based loaders (server only); `slug` is the filename without `.md`.
- `app/blog/page.tsx` (list) and `app/blog/[slug]/page.tsx` (server: loads content + Redis counts) → `Post.tsx` (`"use client"` renderer, `markdown-to-jsx` + `.prose-warm`, like-toggle UI).
- **Views & likes (Upstash Redis):** keys `views:post:${slug}`, `likes:post:${slug}`, and `deduplicate:${hash}:${slug}:{views|likes}` where `hash` is SHA-256 of the client IP (`getHash` in `src/components/utils.ts`). API routes are edge runtime: `app/api/incrementViews/route.ts` (POST, once per IP+slug; called fire-and-forget by `UpdateViewCount.tsx`) and `app/api/likes/route.ts` (GET state / POST toggle — likes store a true/false dedup state since they're toggleable). `PostPreview.tsx` (server) reads the same keys directly for per-card counts.

### Projects gallery (`/projects`)

A gallery of things Dohun designed, built or programmed, read by admissions and program reviewers and by employers. All of it comes from the flat `projects` list in `src/content/handsOn.ts`; adding a project is a data edit there.

- **Gallery** (`app/projects/page.tsx` → client `components/projects/ProjectGallery.tsx`): theme filters (`themes`: Robotics, Accessibility, Automation, Web), three `featured` projects as large tiles, the rest in a thumbnail grid. **Every project needs a real picture** (`thumb` is required): no text tiles and no picture-less rows, both of which looked bad. A filter shows every matching project in one even grid and is kept in the URL (`?theme=web`). A project can have several themes. Photos by other people carry a `credit` (the MTI 2026 ones are CC BY-NC-ND: credit them, don't edit them).
- **Project pages**: each tile opens `/projects/<id>`, a pop-up from in-site links (`app/@modal/(.)projects/[slug]`) and a full page on direct visit (`app/projects/[slug]` → `ProjectStandalone`). Both render `components/projects/ProjectContent.tsx`: the work first (captioned images, CAD gallery, video, or a `flow` diagram), then why, what he did, what came of it, and how it works. If `src/content/projects/<id>.mdx` also exists, its `##` sections are appended in place of `howItWorks` (DSIM); the MDX file still controls the `/portfolio` card's "read more". A slug with only an MDX file falls back to the plain detail page.
- **Links between projects** (`thread`) use `<Link replace>` in the pop-up, so closing it returns to the gallery, and a plain `<a>` on the full page.

It deliberately does **not** use the warm card style: one typeface, no badges, chips or stat cards. Facts must agree with `data.ts` and the résumé; DSIM's live counts come from `getDsimStats()` and are omitted (never faked) when it's unreachable. **TIA's method is patent pending and confidential: say what it does, never how (no libraries, models or technique), here or anywhere on the site.** Images live in `public/images/projects/`.

### Résumé (`/resume`)

`app/resume/page.tsx` embeds a **static** `public/Dohun_Kim_Resume.pdf` (built from `resume/resume.tex` with `yarn resume`; see `resume/README.md`) with a Download button. **The filename is deliberate:** Vercel serves static files with `Content-Disposition: inline; filename="<file name>"`, which overrides the link's `download` attribute and names saves from the embedded viewer, so the file's own name is what visitors get. `/resume.pdf` redirects to it (`next.config.mjs`).

## Conventions

- Files use **tab indentation**.
- Some components type props as `any` (e.g. blog `Post.tsx`, `UpdateViewCount.tsx`) — match the surrounding style rather than over-engineering types unless asked.
- Keep content in `src/content/data.ts` / MDX, not in JSX. Keep motion behind `FadeIn`. These two rules are the backbone of the design.
