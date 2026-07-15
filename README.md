# newsify — redesign

A faster, friendlier way to read the world. A Gen-Z news-reader redesign: one typeface
(Outfit), a clean light + dark system that auto-detects the OS preference, region and topic
filters, a swipeable brief mode, save-for-later, live tickers, an article reader, search, and
full multilingual support (**English · اردو · العربية**) with RTL layout mirroring.

This is a production **Vite + React + TypeScript** implementation of the prototype exported
from [Claude Design](https://claude.ai/design). The original HTML/CSS/JS handoff bundle lives
under [`project/`](./project) for reference; the source of truth is [`src/`](./src).

## Getting started

```bash
npm install
npm run dev        # start the dev server
npm run build      # typecheck (tsc -b) + production build to dist/
npm run preview    # serve the built output
```

Open the dev URL for the **showcase** (`index.html`) — the app running live inside a desktop
browser frame (light) and a phone frame (dark), both fully interactive. The standalone app is
served at **`/app.html`** and accepts a `?theme=light` / `?theme=dark` override.

## What's inside

Two entry points (see [`vite.config.ts`](./vite.config.ts)):

- **`index.html` → `src/showcase/`** — the two-frame presentation page. It iframes the app
  twice (`app.html?theme=light` and `app.html?theme=dark`) so each frame is an isolated
  document with its own theme. `BrowserWindow.tsx` and `IOSFrame.tsx` are dependency-free,
  inline-styled Chrome + iOS device chrome.
- **`app.html` → `src/app/`** — the newsify app itself:
  | File | Responsibility |
  | --- | --- |
  | `App.tsx` | State, routing between views, theme/lang persistence, top bar, ticker, bottom nav, overlays |
  | `screens.tsx` | Feed, right rail, reader, swipe mode, saved, profile, search |
  | `components.tsx` | Cards, hero, tags, avatar, placeholder art, toast |
  | `icons.tsx` | 24×24 line-icon set |
  | `data.ts` | Countries, categories, and the demo-fallback articles |
  | `news.ts` | NewsAPI client — region/topic/language mapping, response → `Article`, graceful fallback |
  | `i18n.ts` | EN/UR/AR translations, RTL config, per-article localization |
  | `styles.css` | Design tokens (light + dark), all component styles, RTL script fonts |

## Features

- **One type system** — Outfit (300–800) throughout; Noto Nastaliq Urdu / Noto Naskh Arabic
  for localized copy.
- **Light + dark** — auto-detected from the OS on first load, toggled in the header, persisted
  to `localStorage`.
- **Two independent language controls** — app (UI chrome, with full RTL mirroring for Urdu &
  Arabic) and news (feed content), both persisted.
- **Region + topic filters**, a breaking-news ticker, ⌘K / Ctrl-K search, save & like,
  an article reader with scroll progress, and a Tinder-style **Swipe Mode** (swipe right to
  save, left to skip).
- **Responsive** — desktop gets a top bar + trending/live right rail; mobile gets a bottom
  dock with a swipe FAB.

## Real-time news (NewsAPI)

The feed is backed by [NewsAPI](https://newsapi.org). Region, topic, and **news language**
selections drive live requests; the app falls back to a built-in demo feed whenever the API
is unreachable, so it never breaks. A small pill in the region row shows **Live**, **Syncing…**,
or **Demo** so you always know which feed you're seeing.

**Setup**

```bash
cp .env.example .env      # then set NEWSAPI_KEY=<your key from newsapi.org/register>
npm run dev
```

**How the key stays safe.** The key is read **server-side only** by the Vite proxy in
`vite.config.ts` — it is never prefixed with `VITE_`, never bundled into client JavaScript,
and `.env` is git-ignored. The browser calls a relative `/newsapi/*` path; the dev/preview
server forwards it to NewsAPI with the `X-Api-Key` header attached.

**Mapping** (`src/app/news.ts`):

- **Region** → `top-headlines?country=…` for NewsAPI-supported countries (US/UK/India/UAE/AU);
  Worldwide and Pakistan (not headline-supported) use `everything` with a composed query.
- **Topic** → NewsAPI category where one exists (business, technology, sports, entertainment,
  general); AI / Crypto / Climate / Trending are searched via `everything`.
- **News language** → NewsAPI `language` (`en`, Urdu → `ud`, Arabic → `ar`).
- Live articles carry their real **cover image** and a **“Read full article”** link to the
  source; the generated duotone art is the fallback when a story has no image.

**Note on deployment.** NewsAPI's Developer plan only allows browser requests from
`localhost`, and the proxy that hides the key runs in the Vite dev/preview server. To ship
this as a static site, put the same one-line proxy behind a serverless function
(e.g. a Vercel/Netlify function or a small Express route) that injects `X-Api-Key` and forwards
to `https://newsapi.org/v2` — the client code needs no change (point `VITE_NEWS_PROXY` at it).

## Notes

- Without a `NEWSAPI_KEY` (or when offline / rate-limited / on a CORS-blocked domain), the app
  serves the bundled demo feed — realistic mock headlines with generated cover art.
- Fonts load from Google Fonts; in fully offline/air-gapped environments they fall back to
  `system-ui`.
