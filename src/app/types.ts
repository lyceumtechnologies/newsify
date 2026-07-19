/* ============ newsify — shared types ============ */

export type Theme = 'light' | 'dark'
export type LangId = 'en' | 'ur' | 'ar'
export type CatId =
  | 'all'
  | 'trend'
  | 'world'
  | 'biz'
  | 'tech'
  | 'ai'
  | 'sport'
  | 'crypto'
  | 'climate'
  | 'culture'
export type CountryId = 'world' | 'pk' | 'us' | 'gb' | 'in' | 'ae' | 'au'

export interface Country {
  id: CountryId
  code: string
  name: string
  short: string
}

export interface Category {
  id: CatId
  label: string
  c: string
}

export interface CatMeta {
  label: string
  c: string
  ico: IconName
}

export interface Article {
  id: string
  title: string
  summary: string
  cat: Exclude<CatId, 'all' | 'trend'>
  src: string
  country: CountryId[]
  body: string[]
  likes: number
  views: string
  read: number
  t: string
  live?: boolean
  hot?: boolean
  /** Real cover image (from a live news source); falls back to generated art when absent. */
  image?: string
  /** Canonical link to the full story on the source site (live articles only). */
  url?: string
}

export interface Lang {
  id: LangId
  native: string
  dir: 'ltr' | 'rtl'
}

/** The shared app context threaded through every screen. */
export interface Ctx {
  theme: Theme
  country: Country
  cat: CatId
  /** Editable profile identity (persisted to the users table). Empty when unset. */
  name: string
  handle: string
  /** Signed-in account email, or null when browsing as a guest device. */
  authEmail: string | null
  saved: Set<string>
  liked: Set<string>
  /** Saved articles (payloads), so the Saved screen persists across feeds/sessions. */
  savedList: Article[]
  filtered: Article[]
  arts: Article[]
  scrollEl: HTMLElement | null
  lang: LangId
  newsLang: LangId
  interests: Set<CatId>
  notifications: boolean
  /** Consecutive-day usage streak (from the backend). */
  streak: number
  setLang: (l: LangId) => void
  setNewsLang: (l: LangId) => void
  setName: (v: string) => void
  setHandle: (v: string) => void
  openAuth: () => void
  signOut: () => void
  toggleSave: (a: Article, silent?: boolean) => void
  toggleLike: (a: Article) => void
  toggleInterest: (c: CatId) => void
  toggleNotifications: () => void
  share: (a?: Article) => void
  open: (a: Article) => void
  back: () => void
  toast: (msg: string) => void
  toggleTheme: () => void
  openSwipe: () => void
  closeSwipe: () => void
  openSearch: () => void
  closeSearch: () => void
}

// Forward reference for icon names (kept in sync with icons.tsx).
export type IconName =
  | 'Home'
  | 'Compass'
  | 'Bolt'
  | 'Bookmark'
  | 'BookmarkF'
  | 'Search'
  | 'Bell'
  | 'Sun'
  | 'Moon'
  | 'Heart'
  | 'HeartF'
  | 'Share'
  | 'Clock'
  | 'ChevR'
  | 'ChevL'
  | 'ArrowL'
  | 'Close'
  | 'Globe'
  | 'Pin'
  | 'Skip'
  | 'Plus'
  | 'Cmd'
  | 'Listen'
  | 'Fire'
  | 'Eye'
  | 'Check'
  | 'User'
  | 'Settings'
  | 'Sparkle'
