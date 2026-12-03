# Inglorious Coderz website

The source of [ingloriouscoderz.it](https://ingloriouscoderz.it): company pages, talks, community events and a bilingual blog.

It is a static site built with the Inglorious Forge stack:

- [`@inglorious/ssx`](https://inglorious.dev/ssx/) renders every page to HTML at build time and hydrates it in the browser.
- [`@inglorious/web`](https://inglorious.dev/web/) and [`@inglorious/store`](https://inglorious.dev/store/) provide the templates (lit-html) and the entity store.
- [`@inglorious/ui`](https://inglorious.dev/ui/) provides the components (Card, Badge, Button, Select, Switch…) with its `inglorious` theme. `src/styles/theme.css` tunes the theme to the site's neon palette. The theme's fonts are self-hosted (`src/styles/fonts.css`), so the site doesn't import `themes/inglorious-fonts.css`.
- [`@inglorious/logo`](https://inglorious.dev) is Icy, the 3D logo on the homepage and on `/icy`.

## Getting started

You need Node.js 26 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev       # dev server with hot reload
pnpm build     # static site in dist/
pnpm preview   # serve dist/ locally
```

Before committing:

```bash
pnpm lint
pnpm format
```

## Project structure

```
plugins/
  vite-plugin-posts.js   Loads blog posts as { metadata, html } modules
public/                  Fonts, images, client logos, copied as-is
src/
  site.config.js         Title, meta tags, i18n, sitemap, RSS, Vite and PWA settings
  pages/                 One folder per route (file-based routing)
  app/                   Shared entity types: layout, navigation, analytics
  store/                 Entity types and initial entities shared by all pages
  common/                i18n and blog helpers
  content/
    blog/<slug>/{en,it}.md   Blog posts, one file per language
    hackathons.js            Community events
  api/                   Google Analytics adapter
  styles/                Global styles, fonts, UI theme overrides, shared page CSS module
vercel.json              Redirects from the old site's URLs
```

SSX aliases `@/` to `src/`: import from another folder with `@/` (`@/common/i18n.js`), and from a file's own folder with `./`.

### Pages

| Route         | Folder                  | Notes                                                   |
| ------------- | ----------------------- | ------------------------------------------------------- |
| `/`           | `src/pages/index.js`    | Landing page, clients, latest posts                     |
| `/work`       | `src/pages/work/`       |                                                         |
| `/talks`      | `src/pages/talks/`      |                                                         |
| `/blog`       | `src/pages/blog/`       | Post list                                               |
| `/blog/:slug` | `src/pages/blog/_slug/` | One page per post, generated from `content/blog/`       |
| `/community`  | `src/pages/community/`  | Hackathons from `content/hackathons.js`                 |
| `/icy`        | `src/pages/icy/`        | Make your own logo                                      |
| `/privacy`    | `src/pages/privacy/`    | Privacy and cookie policy                               |
| `/og`         | `src/pages/og/`         | Layout of the Open Graph image, kept out of the sitemap |

Every page also exists in Italian under `/it/...`.

## Languages

The site is in English (default, no prefix) and Italian (`/it`). Copy lives next to the code that uses it, as `{ en, it }` records:

```js
const COPY = {
  en: { heading: "Talks" },
  it: { heading: "Talk" },
}

const copy = forLocale(COPY, locale) // falls back to English
```

Helpers in `src/common/i18n.js`:

- `forLocale(record, locale)` picks the entry for a locale.
- `localize(path, locale)` turns `/talks` into `/it/talks`.
- `formatDate(date, locale)` formats a front-matter date.
- `pageMeta(...)` builds the per-page meta tags.

## Writing a blog post

1. Create `src/content/blog/<slug>/en.md` and, optionally, `it.md`. A missing translation falls back to English.
2. Add the front matter:

   ```md
   ---
   title: Oracles In Quantum Algorithms
   description: Using quantum superposition to inspect functions in sub-exponential time.
   author: Matteo Antony Mistretta
   date: 2020-04-25
   topic: quantum
   original: en
   ---
   ```

3. Write the post in Markdown. Code blocks are highlighted with highlight.js and math is rendered with KaTeX.
4. Put images in `public/images/blog/`.

Posts are rendered to HTML at build time. Each one is its own chunk, loaded only when its page is opened. The RSS feed (`/feed.xml`) lists the English posts only.

## Adding a hackathon

Add an entry to `src/content/hackathons.js`. After the event, fill in `winner` to feature the Founder's Choice project: the comment at the top of the file shows the shape.

## Analytics and privacy

Google Analytics is loaded only after the visitor accepts it in the consent banner: Inglorious UI's `ConsentBanner`, wired up in `src/app/analytics/`. Accepting and rejecting are equally prominent, closing the banner rejects, and the choice can be changed from the footer. If you add any other tracking or third-party script, update `/privacy` too.

## Deployment

The site is deployed on [Vercel](https://vercel.com). `vercel.json` holds permanent redirects from the URLs of the previous versions of the site: add one whenever a page moves.

The build also produces `sitemap.xml`, `feed.xml` and a PWA manifest with a service worker that caches the app shell only.

## License

MIT
