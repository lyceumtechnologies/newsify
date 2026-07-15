/* ============ newsify — real-time news (NewsAPI) ============ */
import type { Article, CatId, CountryId, LangId } from './types'

/* Client-side path forwarded by the Vite proxy (see vite.config.ts) to NewsAPI
   with the X-Api-Key header injected server-side. The key never reaches the browser. */
const PROXY = import.meta.env.VITE_NEWS_PROXY || '/newsapi'

/* NewsAPI /v2/top-headlines supported country codes. Anything else (world, pk)
   must go through /v2/everything with a composed query. */
const TH_COUNTRIES = new Set([
  'ae', 'ar', 'at', 'au', 'be', 'bg', 'br', 'ca', 'ch', 'cn', 'co', 'cu', 'cz', 'de', 'eg', 'fr',
  'gb', 'gr', 'hk', 'hu', 'id', 'ie', 'il', 'in', 'it', 'jp', 'kr', 'lt', 'lv', 'ma', 'mx', 'my',
  'ng', 'nl', 'no', 'nz', 'ph', 'pl', 'pt', 'ro', 'rs', 'ru', 'sa', 'se', 'sg', 'si', 'sk', 'th',
  'tr', 'tw', 'ua', 'us', 've', 'za',
])

/* Our news-language ids -> NewsAPI language codes (Urdu is "ud" in NewsAPI). */
const LANG_MAP: Record<LangId, string> = { en: 'en', ur: 'ud', ar: 'ar' }

/* Our category ids -> NewsAPI top-headlines categories (where one exists). */
const TH_CAT: Partial<Record<CatId, string>> = {
  biz: 'business',
  tech: 'technology',
  sport: 'sports',
  culture: 'entertainment',
  world: 'general',
}
/* Categories with no headline equivalent — searched via /everything instead. */
const QUERY_ONLY_CATS = new Set<CatId>(['ai', 'crypto', 'climate', 'trend'])

/* Free-text search terms per region / category for the /everything endpoint. */
const REGION_TERM: Partial<Record<CountryId, string>> = {
  pk: 'Pakistan',
  us: '"United States"',
  gb: '"United Kingdom"',
  in: 'India',
  ae: 'UAE OR Emirates',
  au: 'Australia',
}
const CAT_TERM: Partial<Record<CatId, string>> = {
  ai: 'AI OR "artificial intelligence"',
  crypto: 'crypto OR cryptocurrency OR bitcoin',
  climate: 'climate',
  sport: 'sport OR sports',
  biz: 'business OR markets OR economy',
  tech: 'technology OR tech',
  world: 'world',
  culture: 'culture OR entertainment OR arts',
}

export interface NewsQuery {
  region: CountryId
  cat: CatId
  lang: LangId
}

/* ---- NewsAPI response shapes ---- */
interface NewsApiArticle {
  source: { id: string | null; name: string | null }
  author: string | null
  title: string | null
  description: string | null
  url: string | null
  urlToImage: string | null
  publishedAt: string | null
  content: string | null
}
interface NewsApiResponse {
  status: 'ok' | 'error'
  totalResults?: number
  articles?: NewsApiArticle[]
  code?: string
  message?: string
}

/* ---- helpers ---- */
function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

function relTime(publishedAt: string | null): string {
  if (!publishedAt) return ''
  const ms = Date.now() - new Date(publishedAt).getTime()
  if (!Number.isFinite(ms) || ms < 0) return 'now'
  const m = Math.floor(ms / 60000)
  if (m < 1) return 'now'
  if (m < 60) return m + 'm'
  const h = Math.floor(m / 60)
  if (h < 24) return h + 'h'
  return Math.floor(h / 24) + 'd'
}

function cleanContent(content: string | null): string {
  return (content || '').replace(/\s*\[\+\d+\s*chars\]\s*$/i, '').trim()
}

const VALID_CATS = new Set<CatId>(['ai', 'crypto', 'climate', 'biz', 'tech', 'sport', 'culture', 'world'])
function resolveCat(cat: CatId): Exclude<CatId, 'all' | 'trend'> {
  return (VALID_CATS.has(cat) ? cat : 'world') as Exclude<CatId, 'all' | 'trend'>
}

function buildUrl({ region, cat, lang }: NewsQuery): string {
  const language = LANG_MAP[lang]
  const canHeadline = region !== 'world' && TH_COUNTRIES.has(region) && lang === 'en' && !QUERY_ONLY_CATS.has(cat)

  if (canHeadline) {
    const p = new URLSearchParams({ country: region, pageSize: '30' })
    const thc = TH_CAT[cat]
    if (thc && cat !== 'world' && cat !== 'trend') p.set('category', thc)
    return `${PROXY}/top-headlines?${p.toString()}`
  }

  // /everything with a composed query + language filter
  const terms: string[] = []
  const rt = REGION_TERM[region]
  const ct = CAT_TERM[cat]
  if (rt) terms.push(`(${rt})`)
  if (ct) terms.push(`(${ct})`)
  const q = terms.length ? terms.join(' AND ') : 'breaking news'
  const p = new URLSearchParams({ q, language, sortBy: 'publishedAt', pageSize: '30' })
  return `${PROXY}/everything?${p.toString()}`
}

function mapArticle(n: NewsApiArticle, i: number, q: NewsQuery): Article | null {
  const title = (n.title || '').trim()
  if (!title || title === '[Removed]' || !n.url) return null
  const key = hash(n.url)
  const image = n.urlToImage && /^https?:\/\//i.test(n.urlToImage) ? n.urlToImage : undefined
  const body = [n.description || '', cleanContent(n.content)].map((s) => s.trim()).filter(Boolean)
  const publishedMs = n.publishedAt ? new Date(n.publishedAt).getTime() : NaN
  const isLive = Number.isFinite(publishedMs) && Date.now() - publishedMs < 90 * 60000
  return {
    id: 'n' + key,
    title,
    summary: (n.description || '').trim(),
    cat: resolveCat(q.cat),
    src: n.source?.name || n.author || 'News',
    country: [q.region],
    body,
    likes: 40 + (key % 900),
    views: (1 + (key % 40)) + '.' + (key % 9) + 'k',
    read: 2 + (key % 6),
    t: relTime(n.publishedAt),
    live: isLive,
    hot: i < 3,
    image,
    url: n.url,
  }
}

/**
 * Fetch live headlines for the given region/category/language.
 * Returns null on any failure (network blocked, CORS, rate-limit, empty) so the
 * caller can fall back to the built-in mock feed and the UI never breaks.
 */
export async function fetchNews(query: NewsQuery): Promise<Article[] | null> {
  try {
    const res = await fetch(buildUrl(query), { headers: { Accept: 'application/json' } })
    if (!res.ok) {
      console.warn(`[news] request failed: HTTP ${res.status} — falling back to demo feed`)
      return null
    }
    const data = (await res.json()) as NewsApiResponse
    if (data.status !== 'ok' || !Array.isArray(data.articles)) {
      console.warn(`[news] API error (${data.code || 'unknown'}): ${data.message || 'no articles'} — using demo feed`)
      return null
    }
    const seen = new Set<string>()
    const mapped = data.articles
      .map((n, i) => mapArticle(n, i, query))
      .filter((a): a is Article => a !== null)
      .filter((a) => (seen.has(a.id) ? false : (seen.add(a.id), true)))
    return mapped.length ? mapped : null
  } catch (err) {
    console.warn('[news] fetch threw — falling back to demo feed:', err)
    return null
  }
}
