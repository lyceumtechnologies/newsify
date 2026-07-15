/* ============ newsify — API server (news proxy + MySQL persistence) ============
 *
 * One server for both:
 *   - /newsapi/*    → proxied to NewsAPI with the X-Api-Key header injected here
 *                     (the key never reaches the browser).
 *   - /api/user/*   → per-user profile, saved news, interests & settings in MySQL.
 *
 * The DB and NewsAPI credentials are read from the environment (see .env /
 * .env.example) and stay server-side. If the DB is unreachable or unconfigured,
 * the server still runs; /api routes return 503 and the client falls back to
 * localStorage, so the app never breaks.
 */
import express from 'express'
import mysql from 'mysql2/promise'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Load .env (no dependency; Node 20.12+/22 built-in).
try {
  process.loadEnvFile(path.resolve('.env'))
} catch {
  /* no .env file — rely on the ambient environment */
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const PORT = Number(process.env.API_PORT || 8787)
const NEWSAPI_KEY = process.env.NEWSAPI_KEY || ''
const NEWSAPI_BASE = (process.env.NEWSAPI_BASE_URL || 'https://newsapi.org/v2').replace(/\/$/, '')

const app = express()
app.use(express.json({ limit: '1mb' }))

/* -------------------------------------------------------------------------- */
/* MySQL                                                                       */
/* -------------------------------------------------------------------------- */
let pool = null
let dbReady = false
let dbError = ''

function buildSsl() {
  if (String(process.env.DB_SSL || '').toLowerCase() !== 'true') return undefined
  const ca = process.env.DB_SSL_CA_PATH ? fs.readFileSync(process.env.DB_SSL_CA_PATH) : undefined
  const rejectUnauthorized = String(process.env.DB_SSL_REJECT_UNAUTHORIZED || 'false').toLowerCase() === 'true'
  return ca ? { ca, rejectUnauthorized: true } : { rejectUnauthorized }
}

async function initDb() {
  if (!process.env.DB_HOST || !process.env.DB_USERNAME) {
    dbError = 'DB not configured (set DB_HOST / DB_USERNAME in .env)'
    console.warn('[db] ' + dbError + ' — /api routes will return 503')
    return
  }
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE || 'newsify',
      ssl: buildSsl(),
      waitForConnections: true,
      connectionLimit: 8,
      connectTimeout: 10000,
      charset: 'utf8mb4',
      timezone: 'Z',
    })
    await migrate()
    dbReady = true
    console.log(`[db] connected to ${process.env.DB_HOST}/${process.env.DB_DATABASE} ✓`)
  } catch (err) {
    dbError = err?.message || String(err)
    console.warn('[db] connection failed — /api routes will return 503:', dbError)
  }
}

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id            VARCHAR(64)  NOT NULL PRIMARY KEY,
      name          VARCHAR(120) NOT NULL DEFAULT 'Aria Khan',
      handle        VARCHAR(80)  NOT NULL DEFAULT '@aria',
      theme         VARCHAR(10)  NULL,
      app_lang      VARCHAR(5)   NULL,
      news_lang     VARCHAR(5)   NULL,
      region        VARCHAR(8)   NULL,
      notifications TINYINT(1)   NOT NULL DEFAULT 1,
      interests     JSON         NULL,
      created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS collections (
      user_id    VARCHAR(64) NOT NULL,
      kind       ENUM('saved','liked') NOT NULL,
      article_id VARCHAR(96) NOT NULL,
      article    JSON        NOT NULL,
      created_at TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id, kind, article_id),
      KEY idx_user_kind (user_id, kind, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `)
}

const requireDb = (_req, res, next) =>
  dbReady ? next() : res.status(503).json({ error: 'database_unavailable', detail: dbError })

async function ensureUser(id) {
  await pool.query('INSERT IGNORE INTO users (id) VALUES (?)', [id])
}

/* Parse a JSON column that may already be an object (driver-dependent). */
function asJson(v, fallback) {
  if (v == null) return fallback
  if (typeof v === 'object') return v
  try {
    return JSON.parse(v)
  } catch {
    return fallback
  }
}

/* -------------------------------------------------------------------------- */
/* API routes                                                                  */
/* -------------------------------------------------------------------------- */
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: dbReady, news: Boolean(NEWSAPI_KEY), dbError: dbReady ? undefined : dbError })
})

// Load the full user record: profile + settings + saved & liked articles.
app.get('/api/user/:id', requireDb, async (req, res) => {
  const id = String(req.params.id).slice(0, 64)
  await ensureUser(id)
  const [[user]] = await pool.query('SELECT * FROM users WHERE id = ?', [id])
  const [items] = await pool.query(
    'SELECT kind, article FROM collections WHERE user_id = ? ORDER BY created_at DESC',
    [id],
  )
  const saved = []
  const liked = []
  for (const row of items) {
    const article = asJson(row.article, null)
    if (!article) continue
    ;(row.kind === 'saved' ? saved : liked).push(article)
  }
  res.json({
    user: {
      id: user.id,
      name: user.name,
      handle: user.handle,
      theme: user.theme,
      app_lang: user.app_lang,
      news_lang: user.news_lang,
      region: user.region,
      notifications: user.notifications,
      interests: asJson(user.interests, []),
    },
    saved,
    liked,
  })
})

// Upsert profile / settings. Only provided fields are updated.
app.put('/api/user/:id', requireDb, async (req, res) => {
  const id = String(req.params.id).slice(0, 64)
  await ensureUser(id)
  const b = req.body || {}
  const cols = []
  const vals = []
  const set = (col, val) => {
    cols.push(`${col} = ?`)
    vals.push(val)
  }
  if (typeof b.name === 'string') set('name', b.name.slice(0, 120))
  if (typeof b.handle === 'string') set('handle', b.handle.slice(0, 80))
  if (b.theme === 'light' || b.theme === 'dark') set('theme', b.theme)
  if (typeof b.appLang === 'string') set('app_lang', b.appLang.slice(0, 5))
  if (typeof b.newsLang === 'string') set('news_lang', b.newsLang.slice(0, 5))
  if (typeof b.region === 'string') set('region', b.region.slice(0, 8))
  if (b.notifications != null) set('notifications', b.notifications ? 1 : 0)
  if (Array.isArray(b.interests)) set('interests', JSON.stringify(b.interests.slice(0, 40)))
  if (!cols.length) return res.json({ ok: true, updated: 0 })
  vals.push(id)
  await pool.query(`UPDATE users SET ${cols.join(', ')} WHERE id = ?`, vals)
  res.json({ ok: true, updated: cols.length })
})

// Add/replace an article in a collection (saved | liked).
app.put('/api/user/:id/collection/:kind/:articleId', requireDb, async (req, res) => {
  const id = String(req.params.id).slice(0, 64)
  const kind = req.params.kind
  if (kind !== 'saved' && kind !== 'liked') return res.status(400).json({ error: 'bad_kind' })
  const articleId = String(req.params.articleId).slice(0, 96)
  const article = req.body?.article
  if (!article || typeof article !== 'object') return res.status(400).json({ error: 'missing_article' })
  await ensureUser(id)
  await pool.query(
    `INSERT INTO collections (user_id, kind, article_id, article) VALUES (?, ?, ?, CAST(? AS JSON))
     ON DUPLICATE KEY UPDATE article = VALUES(article)`,
    [id, kind, articleId, JSON.stringify(article)],
  )
  res.json({ ok: true })
})

// Remove an article from a collection.
app.delete('/api/user/:id/collection/:kind/:articleId', requireDb, async (req, res) => {
  const id = String(req.params.id).slice(0, 64)
  const kind = req.params.kind
  if (kind !== 'saved' && kind !== 'liked') return res.status(400).json({ error: 'bad_kind' })
  const articleId = String(req.params.articleId).slice(0, 96)
  await pool.query('DELETE FROM collections WHERE user_id = ? AND kind = ? AND article_id = ?', [id, kind, articleId])
  res.json({ ok: true })
})

/* -------------------------------------------------------------------------- */
/* NewsAPI proxy (key injected here, never sent to the browser)                */
/* -------------------------------------------------------------------------- */
app.use('/newsapi', async (req, res) => {
  try {
    const target = NEWSAPI_BASE + req.url // req.url = path + query after /newsapi
    const upstream = await fetch(target, { headers: { 'X-Api-Key': NEWSAPI_KEY, Accept: 'application/json' } })
    const text = await upstream.text()
    res.status(upstream.status)
    res.set('content-type', upstream.headers.get('content-type') || 'application/json')
    res.send(text)
  } catch (err) {
    res.status(502).json({ status: 'error', message: 'news_proxy_failed', detail: String(err?.message || err) })
  }
})

/* -------------------------------------------------------------------------- */
/* Static (production): serve the built client if present                      */
/* -------------------------------------------------------------------------- */
const DIST = path.join(ROOT, 'dist')
if (fs.existsSync(DIST)) {
  app.use(express.static(DIST))
  console.log('[static] serving dist/')
}

// Start listening immediately; connect to the DB in the background so a slow or
// unreachable database never blocks the server (and thus the news proxy) from booting.
app.listen(PORT, () => {
  console.log(`[server] newsify API on http://localhost:${PORT}`)
})
initDb()
