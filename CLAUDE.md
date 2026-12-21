# Project: cjstahoviak.github.io

Personal portfolio and blog for Calvin Stahoviak — roboticist and computer scientist. Deployed with GitHub Pages to the custom domain `https://calvinstahoviak.com` (the `site` in `astro.config.mjs`; the domain itself is set in the repo's Pages settings, so there is no `CNAME` file).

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
- **No JS frameworks.** The site has three small vanilla scripts and no others: the blocking theme check in `<head>` (BaseLayout and JaLayout), the theme toggle (`ThemeToggle.astro`), and the clip player in `Thumbnail.astro`, which plays a looping clip only while it is on screen.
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
- One accent colour, used sparingly. As a fill: the logo square, the square in front of each section label, the footer block. As a thin mark on the page: link underlines, list bullets, the `↗` arrows on `/links`. Body text is never set in it
- A left rail: section labels sit in a fixed 200px column with the content beside them. The project and publication lists use a wider 280px column instead, for the image (`.media-rail`)
- Pictures lead each entry. Every project and publication has an image, a short clip or, failing both, a line icon in a 3:2 frame on the left, 280px wide on both the list pages and the home page rows. Entries are not numbered; the year sits beside the title
- Almost no motion. The one entrance animation is the home hero, which unfolds like a sheet of paper on load (`Unfold`). Nothing else animates on load or on scroll. The looping clips in some image frames are content, not decoration: they play only while on screen and never under reduced motion
- Photos are in colour. `.photo` only sets the square crop; there is no black-and-white filter and no `.photo-color` class any more

### Color Palette

All colors are tokens in the `@theme` block of `src/styles/global.css`. Light is the default theme; `html.dark` remaps them.

| Token | Utility | Light | Dark | Usage |
|-------|---------|-------|------|-------|
| `--color-paper` | `bg-paper` | `#EEEEEC` | `#121212` | Page background |
| `--color-ink` | `text-ink`, `border-ink` | `#111111` | `#EEEEEC` | Text, heavy 2px rules |
| `--color-muted` | `text-muted` | `#4A4A48` | `#A9A9A5` | Secondary text, labels, years |
| `--color-line` | `border-line` | `#C9C9C6` | `#3A3A38` | 1px hairlines between rows |
| `--color-wash` | `bg-wash` | `#E3E3E0` | `#1D1D1C` | The only tinted surfaces: code blocks, and empty image frames (the ground behind an entry's icon) |
| `--color-sheet` | `bg-sheet` | `#FFFFFF` | `#FFFFFF` | The white ground under a chart or diagram fitted (`contain`) into an image frame. The figures are drawn on white, so it stays white in dark mode too |
| `--color-accent` | `bg-accent` | `#D43A12` | `#D43A12` | Accent fills: logo square, section-label squares, footer block |
| `--color-on-accent` | `text-on-accent` | `#FFFFFF` | `#FFFFFF` | Text on the accent fill (4.8:1) |
| `--color-accent-ink` | `text-accent-ink` | `#D43A12` | `#F26A45` | Accent drawn on the page: link underlines, list bullets, the `/links` arrows. 4.1:1 on paper, so never small text |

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
| `.meta` | Years and dates set beside a title. On a list entry the year follows the title, joined by an en space (`&ensp;`) rather than a margin, so a year that wraps starts flush left. A home page row sets it on the right instead |
| `.lede` | Opening paragraph |
| `.action` | A text link on its own line ("All projects →") |

Sizes use `clamp()`, so the same markup works from phone to desktop.

### Layout

- `.shell`: the page container. 1200px max width, fluid gutter (`clamp(1.25rem, 4vw, 2.5rem)`)
- `.rail` / `.rail-label` / `.rail-body`: the left-rail grid. 200px label column plus fluid body from 800px up, a single column below
- `.media-rail`: the same grid with a 280px (`17.5rem`) image column, used by every entry on `/projects` and `/publications`. It reuses `.rail-label` and `.rail-body` for its two columns. Below 800px the image sits above the text, capped at 352px wide
- `.thumb`: the 3:2 image frame (`Thumbnail`). `.thumb-row` is the same 280px frame beside a home page row (a fixed flex item). Below 1024px it sits above the row's text, capped at 352px: the home page's section labels leave too little room beside it sooner than on the list pages
- Heavy rule (`border-t-2 border-ink`) between sections and list entries; hairline (`border-b border-line`) between rows inside a section
- The header is not fixed. On narrow screens the page links wrap under the name; there is no hamburger menu

### Components

| Component | What it is |
|-----------|------------|
| `PageHeader` | Display title with an optional intro line (or a slot) to its right |
| `Section` | Rail section: label (with a small accent square) on the left, content on the right, heavy rule on top |
| `Entry` | Full list entry: title with the year beside it, then body, tags, links. Pass a `Thumbnail` in its `media` slot and the entry uses `.media-rail`, image on the left. With no media (the blog) it keeps the 200px rail and sets the year there. `stacked` drops the left column for use inside a `Section` (`/ja`) |
| `ProjectEntry`, `PublicationEntry` | Thin wrappers that map a project or publication onto `Entry`, filling its `media` slot with a `Thumbnail` (or the entry's icon). A stacked entry has no image. `ProjectEntry` turns `link`, `demo`, `code` and `paper` into "View page", "View demo", "View code" and "Read paper" |
| `Row` | Compact row: title, year on the right, one line of description, hairline. An optional `media` slot puts a `Thumbnail` to the left, or above the text below 1024px (the home page lists) |
| `Thumbnail` | The image beside an entry, in a 3:2 frame. A click opens the image's `href`, or the full-size image. `fit: "contain"` (the default) fits a chart or diagram whole on `bg-sheet`; `fit: "cover"` crops a photo to fill. With a `video`, it plays that clip instead: silent, looping, only while in view and only when motion isn't reduced, with the image as its poster. With no image it shows the entry's `Icon` on `bg-wash`. `size="row"` for home page rows |
| `Icon` | A line icon from Lucide (lucide.dev, ISC licence), path data copied in, in the current text colour. The names are the `IconName` type in `src/data/media.ts` |
| `BrandIcon` | A service logo for the `/links` rows: Simple Icons path data (simpleicons.org, CC0), copied in. LinkedIn has no Simple Icons logo, so it falls back to Lucide's briefcase. The names are `BrandIconName` in `src/data/profile.ts` |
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
├── assets/
│   ├── calvin_stahoviak.jpg, scratch.jpg  # Portraits (home, about, /ja)
│   ├── projects/       # One figure per project, named after its slug
│   └── publications/   # One figure per publication
├── components/         # See the Components table above
├── content/
│   └── blog/           # Markdown blog posts
├── content.config.ts   # Astro 5 content collection schema
├── data/
│   ├── profile.ts      # Name, role, bio, headline facts, social links, /links list (BrandIconName)
│   ├── about.ts        # Skills, experience, education, awards
│   ├── projects.ts     # Projects (home + /projects)
│   ├── publications.ts # Publications (home + /publications)
│   ├── media.ts        # Shared Thumbnail and IconName types for the entry images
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
├── favicon.svg         # Accent square with a geometric "C"
├── media/              # Looping clips for image frames (see below)
└── papers/             # Write-up PDFs linked as "Read paper" (see below)
```

### Project and publication data

- `Project` (`src/data/projects.ts`): `title`, `year`, `description`, `skillTags` (2–5), and optionally `link` (primary page), `demo`, `code` (source repo), `paper` (a path under `public/papers`), `image` (a `Thumbnail`), `icon` (an `IconName`, shown when there is no image; defaults to `code-xml`) and `featured.description` (the shorter line used on the home page)
- `Publication` (`src/data/publications.ts`): citation fields plus `image` and `icon` (defaults to `file-text`)
- Both lists are sorted newest first at build time. The sort is stable, so entries that share a year keep their order in the `entries` array; reorder them there
- `homeProjects` is the first 5 projects of the sorted list. The home page shows every publication

### `public/media/`: clips

Short, silent loops shown in an image frame through `Thumbnail`'s `video` field: H.264 MP4, about 600px wide, no audio track. The `image.src` still matters, as the poster frame and as all that shows under reduced motion. A larger version (a GIF, say) can sit beside the clip as the click target, set as `href`. For example:

```bash
ffmpeg -i input.mov -an -vf "scale=600:-2" -c:v libx264 -pix_fmt yuv420p \
  -crf 28 -preset slow -movflags +faststart public/media/<slug>.mp4
```

### `public/papers/`: write-up PDFs

Course-project write-ups, linked from their entries as "Read paper". Each is built from its LaTeX source in a paper repo, which syncs with Overleaf, and keeps that source's "DRAFT / DO NOT CITE" watermark. Fix a PDF at the source, rebuild it and copy it here; never edit the PDF itself. After pushing to a paper repo, pull the change into Overleaf (Integrations → GitHub) before anyone edits there.

| PDF | Paper repo | Code repo |
|-----|------------|-----------|
| `ggik-plus.pdf` | IK-Solving-With-AI-Paper | generative-graphik (a fork) |
| `vit-attention-analysis.pdf` | ViT-Attention-Analysis-Paper | ViT-Attention-Analysis |
| `multimodal-argument-retrieval.pdf` | Multimodal-Argument-Retrieval-Paper | RAG-Enhanced-Subreddit-Response-Modeling |
| `predicting-sunspot-activity.pdf` | Predicting-Sunspot-Activity-Paper | ST-Adv-Machine-Learning_Solar-Weather-Lab-Predicting-Sunspot-Activity |
| `policy-vs-value-learning.pdf` | RL-Assignment-2-Policy-and-Value-Learning-Paper | — |
| `swept-volume-regression.pdf` | RL-Assignment-1-Neural-Networks-Paper | — |
| `hpl-benchmark.pdf` | HPC-Project-1-HPL-Benchmark-Paper | — |
| `hpcg-benchmark.pdf` | HPC-Project-2-HPCG-Benchmark-Paper | — |

The four paper repos that go with a code repo are public, so the `paper/` submodule in each code repo resolves; the RL and HPC paper repos are private (the HPC ones hold grade reports). The two HPC repos sync from Calvin's own "(Copy)" projects in Overleaf, not the course originals. Building the sources needs `texlive-publishers` (IEEEtran), `texlive-fonts-extra` (the acmart fonts) and `texlive-plain-generic`; build each with `latexmk -pdf main.tex`.

The ViT source holds its figures as full-size PNGs, which make a 21 MB PDF. Build the site copy from a scratch copy of the repo instead, with every figure wider than 1800px scaled to 1800px, the four photo overlays saved as JPEG (quality 90, on white) and the `\includegraphics` paths changed to match. That gives about 3 MB. Leave the repo's own images full size.

The resume and CV PDFs are not in this repo. The Calvin-Stahoviak-Resume-CV
repo builds them on every push and publishes them with GitHub Pages under this
domain, at `/Calvin-Stahoviak-Resume-CV/Calvin_Stahoviak_{Resume,CV}.pdf`.
`src/data/documents.ts` holds those paths; `/resume` and `/cv`
(`src/pages/resume.astro`, `cv.astro`) are short links that forward to them.
Updating the PDFs never requires rebuilding this site.

---

## Content Management

### Adding a project

1. **Figure.** Save one image to `src/assets/projects/<slug>.png` (or `.jpg`). A chart or diagram drawn on white suits the default `fit: "contain"`, which shows it whole on `bg-sheet`; a photo wants `fit: "cover"`. Prefer the figure that tells the result at a glance, and only use one the project's owner may reuse (a figure from a published paper usually belongs to the publisher)
2. **Clip (optional).** Encode it into `public/media/<slug>.mp4` as described above and set `video: "/media/<slug>.mp4"`, with a still of it as the image
3. **Write-up (optional).** Build the PDF from its source, copy it to `public/papers/<slug>.pdf`, and add a row to the table above
4. **Entry.** Import the image at the top of `src/data/projects.ts` and add an object to `entries`:

   ```ts
   {
     title: "Project Title",
     year: 2026,
     description: "Two to four sentences: what was built, how, and the honest result.",
     skillTags: ["Skill One", "Skill Two", "Skill Three"],
     code: "https://github.com/cjstahoviak/<repo>",
     paper: "/papers/<slug>.pdf",
     image: {
       src: figure,
       alt: "What the figure shows, in a sentence or two, including the trend it makes.",
     },
     featured: {
       description: "One line for the home page.",
     },
   },
   ```

   With no image, leave `image` out and set `icon` (or let it default to `code-xml`). A new icon means copying its paths from Lucide into `Icon.astro` and adding its name to `IconName` in `src/data/media.ts`
5. **Order.** The list sorts by year. Within a year, place the entry in `entries` where it should appear; the first 5 overall also show on the home page
6. **`/ja`.** The Japanese page has its own, shorter project list in `src/data/ja.ts` and does not pick up new projects. Leave it unless Calvin asks, and never add Japanese copy without his review
7. **Check.** `npm run build`, then look at `/projects` and the home page in both themes

Publications work the same way, with figures in `src/assets/publications/` and the data in `src/data/publications.ts`.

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
- **Pictures lead, no numerals** — every project and publication gets an image, a clip or an icon in its 3:2 frame; list entries are never numbered
- **Alt text on every image** — say what the figure shows and the result it makes, not just "chart"
- **No decorative motion** — no entrance, scroll or hover animations, apart from the home hero's unfold. Entry clips are content, and play only on screen and never under reduced motion
- **Publication status** — a paper stays `status: "accepted"` in `publications.ts` until it is officially published
