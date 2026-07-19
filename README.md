# newsify — redesign

A faster, friendlier way to read the world. A Gen-Z news-reader redesign: one typeface
(Outfit), a clean light + dark system that auto-detects the OS preference, region and topic
filters, a swipeable brief mode, save-for-later, live tickers, an article reader, search, and
full multilingual support (**English · اردو · العربية**) with RTL layout mirroring.

A **Laravel (PHP + MySQL)** backend serving a **Vite + React + TypeScript** front end
(real-time news via NewsAPI; profile, saved news, interests & settings persisted to the
database). It implements the prototype exported from [Claude Design](https://claude.ai/design)
— the original HTML/CSS/JS handoff bundle lives under [`project/`](./project) for reference;
the source of truth is [`src/`](./src) (React) and the Laravel app (`app/`, `routes/`, `resources/views/`).

## Getting started

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
# set NEWSAPI_KEY + DB_* in .env, then:
php artisan migrate        # creates the users + collections tables
npm run dev                # runs BOTH `php artisan serve` (backend) and `vite` (assets/HMR)
```

Open **http://localhost:8000** for the **showcase** (`/`) — the app running live inside a
desktop browser frame (light) and a phone frame (dark), both fully interactive. The standalone
app is at **`/app`** and accepts a `?theme=light` / `?theme=dark` override.

`npm run dev` starts two processes (via `concurrently`): the **Laravel** dev server (which
serves the Blade pages, `/api` persistence and the `/newsapi` proxy) and the **Vite** dev server
(which serves the React assets with HMR via the `@vite` directive). Everything is same-origin, so
no secret ever reaches the client bundle.

### Production build

```bash
npm run build              # tsc -b (typecheck) + vite build → public/build/
```

Point a web server (Apache/nginx, or `php artisan serve`) at Laravel's `public/` directory.
Laravel serves the pages, the API, the NewsAPI proxy, and the built Vite assets from
`public/build/` — all on one origin.

## What's inside

One Laravel app with two Blade-rendered pages, each mounting a separate React entry point via
`@vite`. The backend owns persistence and the news proxy.

**Backend (Laravel)**

- **`routes/web.php`** — pages (`/` showcase, `/app` app), the persistence API (`/api/user/*`,
  `/api/health`), and the NewsAPI proxy (`/newsapi/*`).
- **`app/Http/Controllers/`** — `UserController` (profile/settings + saved/liked collections in
  MySQL), `NewsProxyController` (forwards to NewsAPI with the `X-Api-Key` injected server-side),
  `HealthController` (reports DB + news status).
- **`database/migrations/`** — `users` (profile + settings + interests JSON) and `collections`
  (saved & liked article payloads).
- `/api/*` and `/newsapi/*` are CSRF-exempt (see `bootstrap/app.php`) because the React client
  talks to them as a same-origin JSON API.

**Frontend (`src/`)**

- **`resources/views/showcase.blade.php` → `src/showcase/`** — the two-frame presentation page.
  It iframes the app twice (`/app?theme=light` and `/app?theme=dark`) so each frame is an
  isolated document with its own theme. `BrowserWindow.tsx` / `IOSFrame.tsx` are dependency-free
  inline-styled Chrome + iOS device chrome.
- **`resources/views/app.blade.php` → `src/app/`** — the newsify app itself:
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

**How the key stays safe.** `NEWSAPI_KEY` is read **server-side only** (`config/services.php` →
`NewsProxyController`) — never prefixed `VITE_`, never bundled into client JavaScript, and `.env`
is git-ignored. The browser calls a relative `/newsapi/*` path, which Laravel forwards to NewsAPI
with the `X-Api-Key` header attached.

**Mapping** (`src/app/news.ts`):

- **Region** → `top-headlines?country=…` for NewsAPI-supported countries (US/UK/India/UAE/AU);
  Worldwide and Pakistan (not headline-supported) use `everything` with a composed query.
- **Topic** → NewsAPI category where one exists (business, technology, sports, entertainment,
  general); AI / Crypto / Climate / Trending are searched via `everything`.
- **News language** → NewsAPI `language` (`en`, Urdu → `ud`, Arabic → `ar`).
- Live articles carry their real **cover image** and a **"Read full article"** link to the
  source; the generated duotone art is the fallback when a story has no image.

## Data persistence (MySQL)

The user's **profile, saved news, interests, and settings** (theme, app + news language,
default region, notifications) are stored in **MySQL** via Laravel (Eloquent + migrations).
Works with any MySQL 8+ / MariaDB (XAMPP locally); create the schema with `php artisan migrate`.

**How it works**

- Identity is a per-device id (`crypto.randomUUID`, stored in `localStorage`) — no login yet, so
  each device is its own "user". Dropping in real auth later means swapping that id for a
  session's user id; the API and schema don't change.
- Two tables: `users` (profile + settings + interests) and `collections` (saved & liked article
  payloads — the full article is stored, so saved stories render even after the live feed moves on).
- The client is **offline-first**: it reads/writes `localStorage` instantly and syncs to MySQL in
  the background (`src/app/store.ts`). If the DB is unavailable, every `/api` route returns 503 and
  the app keeps working from `localStorage` — nothing blocks on the network. Framework services
  (`SESSION`/`CACHE`/`QUEUE`) default to `file`/`sync` so Laravel boots without a database.

**API** (`routes/web.php`): `GET/PUT /api/user/{id}`,
`PUT/DELETE /api/user/{id}/collection/{saved|liked}/{articleId}`, and `GET /api/health`
(reports DB + news status).

For a managed database like **DigitalOcean**, set `DB_SSL=true` (and optionally `DB_SSL_CA_PATH`)
in `.env`, and add your server's IP to the database's **Trusted Sources**.

## Notes

- Without a `NEWSAPI_KEY` (or when offline / rate-limited), the app serves the bundled demo feed —
  realistic mock headlines with generated cover art.
- Without a reachable database, profile/saved/settings persist to `localStorage` only (per device).
- Fonts load from Google Fonts; in fully offline/air-gapped environments they fall back to
  `system-ui`.
