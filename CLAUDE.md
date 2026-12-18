# Project: cjstahoviak.github.io

Personal portfolio and blog for Calvin Stahoviak — roboticist and computer scientist. Deployed to GitHub Pages at `https://cjstahoviak.github.io`.

---

## Tech Stack

- **Framework:** Astro 5 (static site generation, zero JS by default)
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite` plugin — no `tailwind.config` file, all theming lives in `src/styles/global.css` using `@theme` directives)
- **Language:** TypeScript throughout
- **Content:** typed data files in `src/data/` for everything except the blog, which is an Astro content collection (Markdown in `src/content/blog/`)
- **Deployment:** GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`), on push to `main` only
- **Fonts:** Google Fonts (Space Grotesk + Inter, JetBrains Mono for code), loaded via `<link>` in BaseLayout

### Key architectural decisions

- **Pages are layout only.** Copy lives in `src/data/*.ts` (and the blog collection); pages and components only style it. Changing wording never means touching markup, and changing the look never means touching content. Keep it that way.
- **No JS frameworks.** The only script on the site is the theme toggle, vanilla JS in a `<script>` tag in `ThemeToggle.astro`.
- **Theme tokens are Tailwind utilities.** Colors and fonts are declared once in the `@theme` block, which makes each one a utility (`bg-paper`, `text-ink`, `text-muted`, `border-line`, `bg-accent`, `font-display`). The utilities compile to `var(--color-*)`, and `html.dark` remaps the variables, so every element re-themes with no `dark:` variants and no inline `style` attributes.
- **Content collections** use Astro 5's glob loader API. Config is at `src/content.config.ts` (not `src/content/config.ts`). Blog posts use `post.id` for routing (not `post.slug`).

---

## Design System

The look is called **Grid**. It replaced an earlier dark, terminal-styled design in December 2026; nothing from that design (mono headings, gradients, glows, cards, entrance animations, splash screen) should come back.

### Philosophy

Flat Swiss-grid minimalism. A light page, black type, heavy and thin rules, one accent colour. The structure is the decoration.

**Key principles:**
- Typography does the work: very large page titles, small uppercase labels, generous body text
- Rules, not boxes: sections are separated by lines. No cards, borders around content, shadows, gradients or rounded corners
- One accent colour, used sparingly. As a fill: the logo square, the square in front of each section label, the footer block. As a thin mark on the page: the entry numerals, link underlines, list bullets. Body text is never set in it
- A left rail: section labels sit in a fixed 200px column with the content beside them
- Almost no motion. The one entrance animation is the home hero, which unfolds like a sheet of paper on load (`Unfold`). Nothing else animates on load or on scroll
- Photos are black and white (`.photo`), so the accent stays the only colour on the page. The one exception is the portrait on the home page, which is in colour (`.photo-color`) and has a folded corner (`.dog-ear`)

### Color Palette

All colors are tokens in the `@theme` block of `src/styles/global.css`. Light is the default theme; `html.dark` remaps them.

| Token | Utility | Light | Dark | Usage |
|-------|---------|-------|------|-------|
| `--color-paper` | `bg-paper` | `#EEEEEC` | `#121212` | Page background |
| `--color-ink` | `text-ink`, `border-ink` | `#111111` | `#EEEEEC` | Text, heavy 2px rules |
| `--color-muted` | `text-muted` | `#4A4A48` | `#A9A9A5` | Secondary text, labels, years |
| `--color-line` | `border-line` | `#C9C9C6` | `#3A3A38` | 1px hairlines between rows |
| `--color-wash` | `bg-wash` | `#E3E3E0` | `#1D1D1C` | Code blocks (the only tinted surface) |
| `--color-accent` | `bg-accent` | `#D43A12` | `#D43A12` | Accent fills: logo square, section-label squares, footer block |
| `--color-on-accent` | `text-on-accent` | `#FFFFFF` | `#FFFFFF` | Text on the accent fill (4.8:1) |
| `--color-accent-ink` | `text-accent-ink` | `#D43A12` | `#F26A45` | Accent drawn on the page: the numerals, link underlines, list bullets. 4.1:1 on paper, so never small text |

Changing the accent means changing `--color-accent` and `--color-accent-ink` (and the favicon). Check white text on the new fill is at least 4.5:1.

### Typography

| Role | Font | Weight | Notes |
|------|------|--------|-------|
| Headings | Space Grotesk | 500, 700 | Tight negative tracking. `font-display` |
| Body, labels | Inter | 400–600 | `font-sans` |
| Code | JetBrains Mono | 400 | Blog code blocks only. `font-mono` |

Use the named type styles in `global.css` rather than ad-hoc sizes:

| Class | Use |
|-------|-----|
| `.display` | Page titles (the name, "Projects", "About"). `clamp(3.5rem, 10.5vw, 8.5rem)` |
| `.title-lg` | Entry titles on list pages |
| `.title` | Row titles on the home page |
| `.title-sm` | Job titles, degrees, award names |
| `.label` | Small uppercase label: section names, tags, table headers |
| `.meta` | Years and dates set beside a title |
| `.numeral` | The large accent numeral in front of a list entry |
| `.lede` | Opening paragraph |
| `.action` | A text link on its own line ("All projects →") |

Sizes use `clamp()`, so the same markup works from phone to desktop.

### Layout

- `.shell`: the page container. 1200px max width, fluid gutter (`clamp(1.25rem, 4vw, 2.5rem)`)
- `.rail` / `.rail-label` / `.rail-body`: the left-rail grid. 200px label column plus fluid body from 800px up, a single column below
- Heavy rule (`border-t-2 border-ink`) between sections and list entries; hairline (`border-b border-line`) between rows inside a section
- The header is not fixed. On narrow screens the page links wrap under the name; there is no hamburger menu

### Components

| Component | What it is |
|-----------|------------|
| `PageHeader` | Display title with an optional intro line (or a slot) to its right |
| `Section` | Rail section: label (with a small accent square) on the left, content on the right, heavy rule on top |
| `Entry` | Full list entry: numeral + year in the rail, then title, body, tags, links. `stacked` drops the rail for use inside a `Section` |
| `ProjectEntry`, `PublicationEntry` | Thin wrappers that map a project or publication onto `Entry` |
| `Row` | Compact row: title, year on the right, one line of description, hairline |
| `CareerEntry` | One job or degree with its bullet points |
| `SkillCategory` | Labelled, comma-separated list of skills |
| `Facts` | Grid of label/value pairs, each under a thin rule. A column can stack related facts (employer over role) |
| `Emphasis` | Renders a line of copy with any `**marked**` phrase in semibold. Used for skills and bullet points; the markers live in `src/data/about.ts` |
| `Navigation`, `Footer` | Site chrome. Both take props so `/ja` can reuse them with Japanese labels |
| `ThemeToggle` | Light/dark button |
| `Unfold` | Unfolds its content like a sheet of paper when the page opens. It arrives as a small folded packet and opens in three steps: top and bottom, then left and right, then the four corners on their 45° creases. CSS only; the sheet is made of hidden copies swapped for the real content when it ends, and skipped under reduced motion. Home hero only |

### Links and interaction

- Links are underlined by default (1px, 4px offset) in the accent, while the text keeps its own colour; hover thickens the line to 2px. Add `no-underline` only where a link is obviously a link (the nav), and `decoration-current` for links on the accent fill (the footer)
- External links open in a new tab and end with `↗`; internal ones end with `→`; downloads with `↓`
- Hover styles are gated behind `@media (hover: hover) and (pointer: fine)`
- The one pressable non-link (the theme toggle) uses `.pressable`: `scale(0.97)` on `:active`, 160ms
- `:focus-visible` shows a 2px ink outline. Do not remove it

### Dark/Light Mode Implementation

- Default is **light** (no class on `<html>`); the toggle adds `html.dark`
- Preference is persisted to `localStorage` under key `theme` (`"dark"` or `"light"`)
- A blocking inline script in `<head>` (BaseLayout and JaLayout) adds `dark` before first paint, so a saved dark preference never flashes light
- The swap is instant: no transition, no wipe
- Which icon the toggle shows is pure CSS keyed off `html.dark`
- Blog code blocks carry two Shiki palettes (`astro.config.mjs`); `global.css` switches to the dark one under `html.dark`

### Japanese page (`/ja`)

One standalone page, not a translation of the site. All Japanese copy lives in `src/data/ja.ts`. `html[lang="ja"]` in `global.css` adds Noto Sans JP as the CJK fallback for both font tokens and relaxes the display tracking and leading, which are tuned for Latin type. Do not write or edit Japanese copy without the user's review.

---

## File Structure

```
src/
├── components/         # See the Components table above
├── content/
│   └── blog/           # Markdown blog posts
├── content.config.ts   # Astro 5 content collection schema
├── data/
│   ├── profile.ts      # Name, role, bio, headline facts, social links, /links list
│   ├── about.ts        # Skills, experience, education, awards
│   ├── projects.ts     # Projects (home + /projects)
│   ├── publications.ts # Publications (home + /publications)
│   ├── documents.ts    # Paths to the resume and CV PDFs
│   └── ja.ts           # Every Japanese string on /ja
├── layouts/
│   ├── BaseLayout.astro     # Root layout (head, nav, footer, fonts, meta)
│   ├── BlogPostLayout.astro # Blog post wrapper
│   ├── JaLayout.astro       # Root layout for /ja
│   └── PdfRedirect.astro    # Forwarding page behind /resume and /cv
├── pages/
│   ├── index.astro         # Home
│   ├── about.astro         # Bio, facts, skills, experience, education, awards
│   ├── projects.astro      # Project list
│   ├── publications.astro  # Publication list
│   ├── links.astro         # Link tree
│   ├── ja.astro            # Japanese overview
│   ├── resume.astro, cv.astro  # Short links to the PDFs
│   └── blog/
│       ├── index.astro     # Blog index (sorted by date)
│       └── [id].astro      # Individual blog post (dynamic route)
└── styles/
    └── global.css          # Tailwind v4 @theme tokens, type and layout styles, prose
public/
└── favicon.svg         # Accent square with a geometric "C"
```

The resume and CV PDFs are not in this repo. The Calvin-Stahoviak-Resume-CV
repo builds them on every push and publishes them with GitHub Pages under this
domain, at `/Calvin-Stahoviak-Resume-CV/Calvin_Stahoviak_{Resume,CV}.pdf`.
`src/data/documents.ts` holds those paths; `/resume` and `/cv`
(`src/pages/resume.astro`, `cv.astro`) are short links that forward to them.
Updating the PDFs never requires rebuilding this site.

---

## Content Management

### Adding a blog post

Create `src/content/blog/<slug>.md` with frontmatter:

```markdown
---
title: "Post Title"
description: "Short summary."
date: 2026-04-01
tags: ["robotics", "python"]
---

Content here.
```

The post auto-appears on `/blog` and is routed to `/blog/<slug>`.

### Blog post schema

Defined in `src/content.config.ts`:
- `title`: string (required)
- `description`: string (required)
- `date`: coerced Date (required)
- `tags`: string array (optional)

### Prose styling

Blog post content is rendered inside a `<div class="prose">` container. Prose styles are defined in `src/styles/global.css` (not via `@tailwindcss/typography` — they're handwritten to match the design system).

---

## Commands

```bash
npm run dev      # Dev server at http://localhost:4321
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
```

---

## Conventions

- **Content in data, layout in pages.** New copy goes in `src/data/` (or a blog post), never inline in a page
- **No JS frameworks** — keep interactivity in vanilla `<script>` tags, and add as little as possible
- **Color via theme utilities** — `bg-paper`, `text-ink`, `text-muted`, `border-line`, `bg-accent`. Never Tailwind's built-in palette (`text-red-500`) and never a hard-coded hex in markup: neither follows the theme
- **Type via the named styles** — `.display`, `.title-lg`, `.title`, `.title-sm`, `.label`, `.meta`, `.lede`
- **Tailwind for layout/spacing** — margins, padding, flex, grid, breakpoints
- **Rules, not boxes** — separate things with `border-ink` (2px) or `border-line` (1px) lines; no cards, shadows, rounded corners or gradients
- **No decorative motion** — no entrance, scroll or hover animations, apart from the home hero's unfold
- **Publication status** — a paper stays `status: "accepted"` in `publications.ts` until it is officially published
