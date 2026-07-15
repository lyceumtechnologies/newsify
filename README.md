# newsify — redesign

A faster, friendlier way to read the world. A Gen-Z news-reader redesign: one typeface
(Outfit), a clean light + dark system that auto-detects the OS preference, region and topic
filters, a swipeable brief mode, save-for-later, live tickers, an article reader, search, and
full multilingual support (**English · اردو · العربية**) with RTL layout mirroring.

A production **Vite + React + TypeScript** front end backed by an **Express + MySQL** API
(real-time news via NewsAPI; profile, saved news, interests & settings persisted to the
database). It implements the prototype exported from [Claude Design](https://claude.ai/design)
— the original HTML/CSS/JS handoff bundle lives under [`project/`](./project) for reference;
the source of truth is [`src/`](./src) and [`server/`](./server).

## Getting started

```bash
npm install
cp .env.example .env   # add your NewsAPI key + MySQL credentials
npm run dev            # runs BOTH the Vite web server and the API server
npm run build          # typecheck (tsc -b) + production build to dist/
npm start              # production: serve dist/ + API from the Express server
```

`npm run dev` starts two processes (via `concurrently`): the Vite dev server and the Express
**API server** (`server/index.mjs`). Vite proxies `/api` (persistence) and `/newsapi` (news)
to it, so the browser only ever talks same-origin and no secret reaches the client.

Open the dev URL (**`/`**) — this is the app itself. It's **one responsive build**: on a
laptop/desktop it renders the **Web** layout (top bar + trending/live right rail); on a phone
it renders the **App** layout (bottom dock + swipe FAB, no rail). The switch happens at the
1080px breakpoint — resize the window to watch it flip. The two-frame **design gallery** (Web
+ App side by side) lives at **`/showcase.html`**.

## What's inside

Three entry points (see [`vite.config.ts`](./vite.config.ts)) plus one API server:

- **`server/index.mjs`** — Express + mysql2 API server. Owns the MySQL connection (auto-creates
  its tables on first connect), exposes `/api/user/*` for persistence, and proxies `/newsapi/*`
  to NewsAPI with the key injected server-side. In production it also serves the built `dist/`.

- **`index.html` → `src/app/`** — **the app** (what users land on). Responsive: Web layout on
  desktop, App layout on mobile.
- **`app.html` → `src/app/`** — the same app as a clean embed target; accepts a
  `?theme=light` / `?theme=dark` override (used by the gallery's iframes).
- **`showcase.html` → `src/showcase/`** — the design gallery. Iframes the app in a desktop
  Chrome frame (Web, light) and an iOS phone frame (App, dark). `BrowserWindow.tsx` and
  `IOSFrame.tsx` are dependency-free, inline-styled device chrome.

The app source (`src/app/`):
  | File | Responsibility |
  | --- | --- |
  | `App.tsx` | State, routing between views, theme/lang persistence, top bar, ticker, bottom nav, overlays |
  | `screens.tsx` | Feed, right rail, reader, swipe mode, saved, profile, search |
  | `components.tsx` | Cards, hero, tags, avatar, placeholder art, toast |
  | `icons.tsx` | 24×24 line-icon set |
  | `data.ts` | Countries, categories, and the demo-fallback articles |
  | `news.ts` | NewsAPI client — region/topic/language mapping, response → `Article`, graceful fallback |
  | `store.ts` | Persistence client — talks to `/api`, best-effort with localStorage fallback |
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

**How the key stays safe.** The key is read **server-side only** by the API server
(`server/index.mjs`) — never prefixed with `VITE_`, never bundled into client JavaScript, and
`.env` is git-ignored. The browser calls a relative `/newsapi/*` path (proxied by Vite in dev,
served directly by the API server in production), which forwards to NewsAPI with the
`X-Api-Key` header attached.

**Mapping** (`src/app/news.ts`):

- **Region** → `top-headlines?country=…` for NewsAPI-supported countries (US/UK/India/UAE/AU);
  Worldwide and Pakistan (not headline-supported) use `everything` with a composed query.
- **Topic** → NewsAPI category where one exists (business, technology, sports, entertainment,
  general); AI / Crypto / Climate / Trending are searched via `everything`.
- **News language** → NewsAPI `language` (`en`, Urdu → `ud`, Arabic → `ar`).
- Live articles carry their real **cover image** and a **“Read full article”** link to the
  source; the generated duotone art is the fallback when a story has no image.

**Note on deployment.** NewsAPI's Developer plan only allows browser requests from `localhost`;
in production the API server proxies the calls so the browser never hits NewsAPI directly.
Deploy the whole thing as a Node service (`npm run build && npm start`) — the Express server
serves the built `dist/` and handles both `/api` and `/newsapi` on the same origin.

## Data persistence (MySQL)

The user's **profile, saved news, interests, and settings** (theme, app + news language,
default region, notifications) are stored in **MySQL**. Works with any MySQL 8+; the schema is
created automatically on first connect — no manual migration.

**Setup:** fill the `DB_*` values in `.env` (see `.env.example`), then `npm run dev`. For a
managed database like **DigitalOcean**, set `DB_SSL=true` and add your server's IP to the
database's **Trusted Sources**, or the connection will time out.

**How it works**

- Identity is a per-device id (`crypto.randomUUID`, stored in `localStorage`) — no login yet, so
  each device is its own "user". Dropping in real auth later means swapping that id for a
  session's user id; the API and schema don't change.
- Two tables: `users` (profile + settings + interests) and `collections` (saved & liked article
  payloads — the full article is stored, so saved stories render even after the live feed moves on).
- The client is **offline-first**: it reads/writes `localStorage` instantly and syncs to MySQL in
  the background (`src/app/store.ts`). If the API or DB is unavailable, every call no-ops and the
  app keeps working from `localStorage` — nothing blocks on the network.

**API** (`server/index.mjs`): `GET/PUT /api/user/:id`,
`PUT/DELETE /api/user/:id/collection/{saved|liked}/:articleId`, and `GET /api/health`
(reports DB + news status).

## Notes

- Without a `NEWSAPI_KEY` (or when offline / rate-limited / on a CORS-blocked domain), the app
  serves the bundled demo feed — realistic mock headlines with generated cover art.
- Without a reachable database, profile/saved/settings persist to `localStorage` only (per device).
- Fonts load from Google Fonts; in fully offline/air-gapped environments they fall back to
  `system-ui`.
