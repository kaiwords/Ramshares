# Ramshares

A personal blog. Categories: **Finance**, **Spiritual**, **Tech & Tools**, **Business**, **Books**, **Lifestyle**.

Built with **Vite + React + TypeScript + Tailwind**, with posts authored as markdown files. Static SPA, deployable for free on Vercel or Netlify. Only people with write access to this repo can publish.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3257.

## Write a new post

Three options. Pick whichever you prefer.

### Option A — admin editor (recommended)

Run the dev server, then open [http://localhost:3257/admin](http://localhost:3257/admin) in your browser. You get a list of all posts (drafts + live), a "+ New post" form with category, date, excerpt, draft toggle and a markdown body editor, plus edit/delete for existing posts. Everything writes straight to `content/posts/*.md`.

The admin is **dev-only**: the `/api/admin/posts` endpoints only exist while Vite's dev server is running, and the Admin link only appears in dev. On the deployed site `/admin` will load but show 404 (admin guard) and any write attempts would 404 anyway. `git push` to publish what you've written.

### Option B — guided CLI

```powershell
npm run new-post
```

It prompts for title, category, excerpt, and creates a draft `.md` file in `content/posts/`. Open the file in your editor, write your post, then set `draft: false` in the frontmatter to publish.

### Option C — manual

Create a new file `content/posts/your-slug.md`:

```markdown
---
title: "Your title"
date: "2026-05-13"
category: "finance"        # finance | spiritual | tech | business | books | lifestyle
excerpt: "One sentence summary."
draft: false               # set to true to hide from the site
---

Write the post body here in regular markdown.
```

Save. The post shows up immediately in dev (Vite picks up the new file). Push to git to deploy.

## Categories

Defined in [src/lib/site.config.ts](src/lib/site.config.ts). To add a new category:

1. Add a new entry to the `categories` array (with a `color` and `tint`).
2. Add the slug to the `CategorySlug` type.
3. Add the slug to `VALID_CATEGORIES` in [scripts/new-post.mjs](scripts/new-post.mjs) and [plugins/admin-api.ts](plugins/admin-api.ts).

## External links

Every external `http(s)` link inside a post is automatically given `target="_blank" rel="noopener noreferrer"`. Just write normal markdown links.

## Typography

Fraunces (display serif) and Inter (UI sans) are loaded from Google Fonts in [index.html](index.html).

## Deploy

The project builds to static HTML/JS in `dist/`. Both providers below need an SPA rewrite so deep links like `/post/foo` fall back to `index.html` — this is already configured for you.

### Vercel

1. Push this repo to GitHub.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.
4. Deploy. [vercel.json](vercel.json) handles SPA rewrites.

### Netlify

1. Push to GitHub.
2. Import in Netlify. Build command: `npm run build`. Publish directory: `dist`.
3. Deploy. [public/_redirects](public/_redirects) handles SPA fallback.

## Site config

All branding lives in [src/lib/site.config.ts](src/lib/site.config.ts) — site name, tagline, your name, email, social links, and the category list.

## File layout

```
index.html              # Vite entry
vite.config.ts          # Vite + admin-api plugin
plugins/admin-api.ts    # dev-only /api/admin/posts middleware
src/
  main.tsx              # React entry
  App.tsx               # routes
  components/           # Layout, PostCard, CategoryPill, PostForm
  routes/               # Home, Blog, Topics, Category, Post, About, NotFound
    admin/              # AdminLayout, AdminIndex, AdminNew, AdminEdit
  lib/                  # site.config, posts (import.meta.glob), admin-client, format
  styles/globals.css
content/posts/          # your markdown posts go here
public/                 # static assets (favicon, _redirects)
scripts/new-post.mjs    # CLI post scaffolding
```

## Notes on the architecture

This is a **static SPA**. The browser ships a small React bundle that imports every markdown file at build time (`import.meta.glob`), parses frontmatter with `front-matter`, renders body with `marked`, and routes client-side with `react-router-dom`.

- **Pro:** zero backend, free hosting, fast first interaction after JS loads, simple mental model.
- **Con:** worse SEO than SSR/SSG for content-heavy sites — search engines see an empty shell until JS runs. If SEO becomes important, switch to Astro or add a prerender step.
