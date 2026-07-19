# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # runs BOTH `php artisan serve` (backend) and `vite` (assets/HMR) via concurrently
npm run dev:web    # Vite only — no backend (API/news/pages won't work)
npm run serve      # `php artisan serve` only
npm run build      # tsc -b (typecheck) + vite build → public/build/
npm run typecheck  # tsc -b --noEmit
php artisan migrate          # create the users + collections tables
php artisan test             # PHPUnit (default Laravel example tests)
php artisan route:list       # inspect routes
```

There is **no JS test runner and no linter**. `tsc -b` (via `build`/`typecheck`) is the only
static check for the React side; `php artisan test` runs the PHP side.

Environment: `cp .env.example .env`, `php artisan key:generate`, set `NEWSAPI_KEY` and `DB_*`.
The app runs fully without either — see the two fallbacks below.

## Architecture

This is a **Laravel (PHP 8.3+) app** that serves a **Vite + React + TypeScript** front end. It
implements a Claude Design prototype; the original HTML/CSS/JS handoff bundle lives under
`project/` **for reference only** — never edit it. Source of truth is `src/` (React) and the
Laravel app (`app/`, `routes/`, `resources/views/`, `database/`, `config/`).

> Note: this replaced an earlier Express + `mysql2` backend (`server/index.mjs`, now removed).
> If you see references to Express/Node in old commits, the equivalent now lives in Laravel
> controllers. Laravel is **Framework 13** on PHP 8.3.

### Two pages, two React entry points

Vite is wired through `laravel-vite-plugin` (see `vite.config.ts`), with **two inputs**:
`src/app/main.tsx` and `src/showcase/main.tsx`. Each is mounted by a Blade view via `@vite(...)`:

- **`/` → `resources/views/showcase.blade.php` → `src/showcase/`** — a presentation page that
  iframes the app twice: a full-width live frame (`/app?theme=light`) and a phone frame
  (`/app?theme=dark`), so each frame is an isolated document with its own theme. `IOSFrame.tsx`
  is dependency-free device chrome for the phone frame.
- **`/app` → `resources/views/app.blade.php` → `src/app/`** — the actual newsify app. Reads
  `?theme=light|dark` from `location.search` (App.tsx) to override OS detection.

When changing app behavior you almost always edit `src/app/`. The showcase just embeds it. The
React entries import their own CSS (`styles.css` / `showcase.css`) — Vite handles all styling; there
is no Tailwind despite the Laravel default (it was removed).

### `src/app/` layout

| File | Responsibility |
| --- | --- |
| `App.tsx` | Root state, view routing, theme/lang persistence, top bar, ticker, bottom nav, overlays. Builds the `Ctx` object. |
| `screens.tsx` | Feed, right rail, reader, swipe mode, saved, profile, search |
| `components.tsx` | Cards, hero, tags, avatar, placeholder art, toast |
| `types.ts` | Shared types. **`Ctx` is the app-wide context object** threaded through every screen — state plus all action callbacks. |
| `news.ts` | NewsAPI client: maps region/topic/language → NewsAPI query, response → `Article`, graceful fallback |
| `store.ts` | Persistence client → `/api`; best-effort, never blocks |
| `i18n.ts` | EN/UR/AR translations, RTL config, per-article localization |
| `data.ts` | Countries, categories, demo-fallback articles |
| `styles.css` | Design tokens (light + dark), all component styles, RTL script fonts |

### Backend (Laravel)

All routes are in **`routes/web.php`** (there is no `api.php`). Controllers in
`app/Http/Controllers/`:

- **`UserController`** — `/api/user/*`: profile/settings (Eloquent `User` model, string UUID PK,
  no auth) + saved/liked `collections` (queried via the `DB` facade because of the composite key).
  The client sends camelCase settings (`appLang`, `newsLang`); the DB columns and the GET response
  are **snake_case** (`app_lang`, `news_lang`) — the response shape is consumed directly by
  `App.tsx`, so keep it stable.
- **`NewsProxyController`** — `/newsapi/{path}`: forwards to NewsAPI with `X-Api-Key` injected from
  `config('services.newsapi')`. **Never expose the key to the client / never prefix it `VITE_`.**
- **`HealthController`** — `/api/health`: reports DB connectivity + whether a news key is set.

Backend invariants:
- `/api/*` and `/newsapi/*` are **CSRF-exempt** (`bootstrap/app.php`) — the React client is a
  same-origin JSON API consumer and sends no CSRF token. Don't wrap these in the `web` CSRF group.
- Every `UserController` DB access is wrapped in try/catch → **503** on failure (`database_unavailable`).
  This is intentional: the client treats non-2xx as "offline" and falls back to localStorage.
- `SESSION_DRIVER`/`CACHE_STORE`/`QUEUE_CONNECTION` default to `file`/`file`/`sync` so **Laravel
  boots even with no database**. Don't switch these to `database` — it would break the
  offline-without-DB guarantee.
- `config/database.php` uses `PDO::MYSQL_ATTR_SSL_*` constants (not Laravel 13's default
  `Pdo\Mysql::…`, which only exists on PHP 8.4+). `DB_SSL` / `DB_SSL_CA_PATH` toggle TLS for
  managed databases.

### Two graceful-degradation paths (core to the design — preserve them)

1. **No/failed NewsAPI** → `news.ts` returns the bundled demo feed from `data.ts`. A pill shows Live / Syncing… / Demo.
2. **No/failed DB** → `/api` routes 503; `store.ts` resolves those to null and the app persists to
   `localStorage` only. Offline-first: reads/writes localStorage instantly, syncs to MySQL in the background.

Never let a network/DB failure throw up to the UI — both the client (`store.ts`, `news.ts`) and the
server (503s) are built to degrade silently.

### Identity

No auth. A per-device UUID (`getUserId()` in `store.ts`, `localStorage` key `nf-uid`) is the user
id and the `users.id` primary key. Adding real auth later means swapping that id for a session
user id — the API and schema don't change.

### i18n / RTL

Two independent language controls: **app language** (UI chrome, with full RTL mirroring for
Urdu/Arabic) and **news language** (feed content). Both persist. When touching layout, account for
`dir: 'rtl'` — see `i18n.ts` and the RTL rules in `styles.css`.
