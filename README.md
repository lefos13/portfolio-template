# Lefteris Evangelinos - Portfolio

Personal portfolio built with [Astro](https://astro.build). It presents consulting and agentic development work, a career timeline, and literary work. The site deploys to GitHub Pages at `https://lefos13.github.io/portfolio-template` (the `base` path is set in `astro.config.mjs`).

## Commands

| Command           | Action                                             |
| :---------------- | :------------------------------------------------- |
| `npm install`     | Install dependencies                               |
| `npm run dev`     | Dev server at `localhost:4321/portfolio-template`  |
| `npm run build`   | Production build to `./dist/`                      |
| `npm run preview` | Preview the production build                       |

## Project Structure

```text
src/
  content.json            All page copy (home, about, timeline, projects)
  data/projects.ts        Project registry: order, slugs, hrefs
  data/social.ts          LinkedIn / GitHub / Instagram links and icons
  styles/global.css       Design tokens and shared primitives
  layouts/BaseLayout.astro  Page shell: head, header, main, footer, scroll reveal
  layouts/BlogPost.astro  Blog article layout
  components/             Header, Footer, ProjectLayout, highlight/metric/stack grids
  pages/                  Routes (home, about, timeline, blog, projects/*)
```

## Design System

The site is laid out as a book: an editorial grid with rules instead of cards, drop caps, and one color per chapter. `src/styles/global.css` defines every color, type size, spacing step, and motion value as CSS custom properties. Light is the default palette, and a dark one applies under `prefers-color-scheme: dark`.

Chapter themes override the color tokens for a whole section: `.theme-blue` (work), `.theme-ink` (expertise), `.theme-amber` (writing).

Shared classes: `.container`, `.section`, `.eyebrow`, `.btn--primary`, `.btn--ghost`, `.callout`, `.tag`, `.tag-list`, `.prose`, `.drop-cap`, `.stretched`.

Fonts are Playfair Display (headings), Source Serif 4 (body), and JetBrains Mono (labels), self-hosted through `@fontsource-variable`. Playfair has no Greek alphabet, so Greek titles use `--font-body`.

## Adding a Project

1. Add the project copy under `pages.projects.<slug>` in `src/content.json`, including a `links` array (it can be empty). `src/pages/projects/[slug].astro` renders the page.
2. Add a card entry (title, slug, description, tags) to `pages.home.featuredProjects.projects`, or to `more` for the short list.

The header menu, the mobile menu, and the home grid all read from `src/data/projects.ts`, so there is no other list to update.
