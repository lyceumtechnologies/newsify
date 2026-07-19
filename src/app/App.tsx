/* ============ newsify — main app ============ */
import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import type { Article, Country, CatId, Ctx, LangId, Theme } from './types'
import { ARTICLES, COUNTRIES, CATS } from './data'
import { Icon } from './icons'
import {
  I18N_LANGS,
  catLabel,
  countryName,
  countryShort,
  locArticle,
  setI18n,
  t,
} from './i18n'
import { Avatar, Logo, Toast } from './components'
import { Feed, Profile, Rail, Reader, Saved, SearchOverlay, SwipeMode } from './screens'
import { fetchNews } from './news'
import {
  authLogin,
  authLogout,
  authRegister,
  getUserId,
  loadAlerts,
  loadState,
  markAlertsRead,
  removeItem,
  saveItem,
  saveSettings,
  visit,
} from './store'
import type { Account, Alert } from './store'

function load<T>(k: string, def: T): T {
  try {
    const v = localStorage.getItem(k)
    return v ? (JSON.parse(v) as T) : def
  } catch {
    return def
  }
}
function save(k: string, v: unknown): void {
  try {
    localStorage.setItem(k, JSON.stringify(v))
  } catch {
    /* ignore */
  }
}

type View = 'home' | 'reader' | 'saved' | 'profile'

/* -------- language menu (app language + news language) -------- */
function LangMenu({ ctx, close }: { ctx: Ctx; close: () => void }) {
  const group = (label: string, cur: LangId, set: (l: LangId) => void): ReactNode => (
    <div style={{ padding: '6px 0' }}>
      <div className="eyebrow" style={{ marginBottom: 8 }}>
        {label}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {I18N_LANGS.map((l) => (
          <button
            key={l.id}
            className={'langrow' + (cur === l.id ? ' on' : '')}
            onClick={() => set(l.id)}
          >
            <span dir="auto">{l.native}</span>
            {cur === l.id && <Icon.Check size={16} />}
          </button>
        ))}
      </div>
    </div>
  )
  return (
    <div className="langmenu-overlay" onClick={close}>
      <div className="langmenu" onClick={(ev) => ev.stopPropagation()}>
        {group(t('appLang'), ctx.lang, ctx.setLang)}
        <div style={{ height: 1, background: 'var(--line)', margin: '8px 0' }} />
        {group(t('newsLang'), ctx.newsLang, ctx.setNewsLang)}
      </div>
    </div>
  )
}

/* -------- relative time for alerts (e.g. "2m", "3h", "1d") -------- */
function fmtAlertTime(at: string | null): string {
  if (!at) return ''
  const ms = Date.now() - new Date(at.replace(' ', 'T')).getTime()
  if (!Number.isFinite(ms) || ms < 0) return 'now'
  const m = Math.floor(ms / 60000)
  if (m < 1) return 'now'
  if (m < 60) return m + 'm'
  const h = Math.floor(m / 60)
  if (h < 24) return h + 'h'
  return Math.floor(h / 24) + 'd'
}

/* -------- notification alerts dropdown -------- */
function AlertsPanel({ alerts, close }: { alerts: Alert[]; close: () => void }) {
  return (
    <div className="langmenu-overlay" onClick={close}>
      <div className="alertmenu" onClick={(ev) => ev.stopPropagation()}>
        <div className="alertmenu-h">{t('alerts')}</div>
        {alerts.length === 0 ? (
          <div className="alert-empty">{t('noAlerts')}</div>
        ) : (
          <div className="alert-list">
            {alerts.map((a) => (
              <a
                key={a.key}
                className={'alert-row' + (a.read ? '' : ' unread')}
                href={a.url || undefined}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={'alert-dot' + (a.read ? ' read' : '')} />
                <div className="alert-body">
                  <div className="alert-title">{a.title}</div>
                  <div className="alert-meta">
                    {[a.source, fmtAlertTime(a.at)].filter(Boolean).join(' · ')}
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* -------- sign up / log in modal -------- */
function AuthModal({
  deviceId,
  reason,
  onAuthed,
  close,
}: {
  deviceId: string
  reason: 'save' | 'default'
  onAuthed: (a: Account) => void
  close: () => void
}) {
  const [mode, setMode] = useState<'signup' | 'login'>('signup')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const errText = (code?: string): string => {
    if (code === 'email_taken') return t('errEmailTaken')
    if (code === 'invalid_credentials') return t('errBadCreds')
    if (code === 'invalid_input') return t('errBadInput')
    if (code === 'offline') return t('errOffline')
    return t('errOffline')
  }

  async function submit(ev: FormEvent) {
    ev.preventDefault()
    if (busy) return
    setErr('')
    setBusy(true)
    const res =
      mode === 'signup'
        ? await authRegister(email.trim(), password, name.trim(), deviceId)
        : await authLogin(email.trim(), password, deviceId)
    setBusy(false)
    if (res.ok && res.account) onAuthed(res.account)
    else setErr(errText(res.error))
  }

  return (
    <div className="auth-overlay" onClick={close}>
      <form className="auth-card" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <button type="button" className="auth-x" onClick={close} aria-label="Close">
          <Icon.Close size={18} />
        </button>
        <div className="auth-title">{reason === 'save' ? t('authTitleSave') : t('authTitle')}</div>
        <div className="auth-sub">{t('authSub')}</div>

        {mode === 'signup' && (
          <label className="auth-field">
            <span>{t('nameLabel')}</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
        )}
        <label className="auth-field">
          <span>{t('emailLabel')}</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label className="auth-field">
          <span>{t('passwordLabel')}</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            required
          />
        </label>

        {err && <div className="auth-err">{err}</div>}

        <button type="submit" className="auth-submit" disabled={busy}>
          {mode === 'signup' ? t('signUp') : t('logIn')}
        </button>
        <button
          type="button"
          className="auth-switch"
          onClick={() => {
            setErr('')
            setMode((m) => (m === 'signup' ? 'login' : 'signup'))
          }}
        >
          {mode === 'signup' ? t('haveAccount') : t('needAccount')}
        </button>
      </form>
    </div>
  )
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const u = new URLSearchParams(location.search).get('theme')
    if (u === 'light' || u === 'dark') return u
    return (
      load<Theme | null>('nf-theme', null) ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    )
  })
  const [lang, setLang] = useState<LangId>(() => load<LangId>('nf-lang', 'en'))
  const [newsLang, setNewsLang] = useState<LangId>(() => load<LangId>('nf-newslang', 'en'))
  const [country, setCountry] = useState<Country>(
    () => COUNTRIES.find((x) => x.id === load('nf-country', 'world')) || COUNTRIES[0],
  )
  const [cat, setCat] = useState<CatId>('all')
  const [view, setView] = useState<View>('home')
  const [article, setArticle] = useState<Article | null>(null)
  // Saved/liked are stored as article payloads so they persist across feeds & sessions.
  const [savedItems, setSavedItems] = useState<Article[]>(() => load<Article[]>('nf-saved-items', []))
  const [likedItems, setLikedItems] = useState<Article[]>(() => load<Article[]>('nf-liked-items', []))
  const [interests, setInterests] = useState<Set<CatId>>(
    () => new Set(load<CatId[]>('nf-interests', ['world', 'ai', 'climate'])),
  )
  const [notifications, setNotifications] = useState<boolean>(() => load<boolean>('nf-notif', true))
  const [streak, setStreak] = useState<number>(() => load<number>('nf-streak', 0))
  // Strip the legacy demo identity if it was cached to localStorage on an old build.
  const [name, setName] = useState<string>(() => {
    const v = load<string>('nf-name', '')
    return v === 'Aria Khan' ? '' : v
  })
  const [handle, setHandle] = useState<string>(() => {
    const v = load<string>('nf-handle', '')
    return v === '@aria' ? '' : v
  })
  const [swipe, setSwipe] = useState(false)
  const [search, setSearch] = useState(false)
  const [langMenu, setLangMenu] = useState(false)
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [alertsOpen, setAlertsOpen] = useState(false)
  const [account, setAccount] = useState<Account | null>(() => load<Account | null>('nf-account', null))
  const [authOpen, setAuthOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState('')
  const [liveArts, setLiveArts] = useState<Article[] | null>(null)
  const [newsLoading, setNewsLoading] = useState(false)
  const scrollRef = useRef<HTMLElement>(null)
  const toastT = useRef<ReturnType<typeof setTimeout> | null>(null)
  const deviceId = useRef<string>(getUserId())
  // Effective identity for the API: the account's canonical id when signed in,
  // else this device's UUID. Kept in a ref so callbacks always read the latest.
  const uid = useRef<string>(account?.userId ?? deviceId.current)
  const pendingSave = useRef<Article | null>(null)
  const hydrated = useRef(false)

  const savedSet = useMemo(() => new Set(savedItems.map((a) => a.id)), [savedItems])
  const likedSet = useMemo(() => new Set(likedItems.map((a) => a.id)), [likedItems])

  setI18n(lang, newsLang) // make t()/locArticle() current before children render

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    save('nf-theme', theme)
  }, [theme])
  useEffect(() => {
    const rtl = lang === 'ur' || lang === 'ar'
    document.documentElement.lang = lang
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
    document.documentElement.setAttribute('data-lang', lang)
    save('nf-lang', lang)
  }, [lang])
  useEffect(() => {
    document.documentElement.setAttribute('data-newslang', newsLang)
    save('nf-newslang', newsLang)
  }, [newsLang])
  useEffect(() => save('nf-country', country.id), [country])
  useEffect(() => save('nf-saved-items', savedItems), [savedItems])
  useEffect(() => save('nf-liked-items', likedItems), [likedItems])
  useEffect(() => save('nf-interests', [...interests]), [interests])
  useEffect(() => save('nf-notif', notifications), [notifications])
  useEffect(() => save('nf-streak', streak), [streak])
  useEffect(() => save('nf-name', name), [name])
  useEffect(() => save('nf-handle', handle), [handle])
  useEffect(() => {
    uid.current = account?.userId ?? deviceId.current
    save('nf-account', account)
  }, [account])
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [view, article])

  // Hydrate from MySQL on first load (server is source of truth when reachable);
  // falls back silently to the localStorage values already initialized above.
  useEffect(() => {
    loadState(uid.current).then((data) => {
      if (data?.user) {
        const u = data.user
        if (u.theme === 'light' || u.theme === 'dark') setTheme(u.theme)
        if (u.app_lang) setLang(u.app_lang)
        if (u.news_lang) setNewsLang(u.news_lang)
        if (u.region) setCountry(COUNTRIES.find((c) => c.id === u.region) || COUNTRIES[0])
        if (u.notifications != null) setNotifications(!!u.notifications)
        if (u.name) setName(u.name)
        if (u.handle) setHandle(u.handle)
        if (typeof u.streak === 'number') setStreak(u.streak)
        if (Array.isArray(u.interests) && u.interests.length) setInterests(new Set(u.interests))
        if (Array.isArray(data.saved)) setSavedItems(data.saved)
        if (Array.isArray(data.liked)) setLikedItems(data.liked)
      }
      hydrated.current = true
    })
  }, [])

  // Write settings/profile through to MySQL after hydration (best-effort).
  useEffect(() => {
    if (!hydrated.current) return
    saveSettings(uid.current, {
      name,
      handle,
      theme,
      appLang: lang,
      newsLang,
      region: country.id,
      notifications,
      interests: [...interests],
    })
  }, [name, handle, theme, lang, newsLang, country, notifications, interests])

  // Notification alerts: server generates them from breaking headlines matching
  // region + interests. Refresh on load and whenever those inputs change. When
  // notifications are off we neither fetch nor show a badge.
  useEffect(() => {
    if (!notifications) {
      setAlerts([])
      return
    }
    loadAlerts(uid.current).then((r) => {
      if (r) setAlerts(r.alerts)
    })
  }, [notifications, country, newsLang, interests])

  // Advance the day streak on app open (and whenever the active account changes).
  useEffect(() => {
    const id = account?.userId ?? deviceId.current
    visit(id).then((r) => {
      if (r && typeof r.streak === 'number') setStreak(r.streak)
    })
  }, [account])

  // ⌘K / Ctrl-K opens search (matches the visible kbd hint)
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault()
        setSearch(true)
      } else if (ev.key === 'Escape') {
        setSearch(false)
        setSwipe(false)
        setLangMenu(false)
        setAlertsOpen(false)
        setAuthOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // After a successful sign up / log in: adopt the account, re-hydrate its
  // (merged) collections, and complete whatever save prompted the modal.
  async function onAuthed(acct: Account) {
    setAccount(acct)
    uid.current = acct.userId
    if (acct.name) setName(acct.name)
    setAuthOpen(false)

    const pending = pendingSave.current
    pendingSave.current = null
    if (pending) {
      setSavedItems((list) => (list.some((x) => x.id === pending.id) ? list : [pending, ...list]))
      await saveItem(acct.userId, 'saved', pending)
      toast(t('savedLater'))
    }

    const data = await loadState(acct.userId)
    if (data?.user) {
      if (Array.isArray(data.saved)) setSavedItems(data.saved)
      if (Array.isArray(data.liked)) setLikedItems(data.liked)
    }
  }

  function signOut() {
    if (account) authLogout(account.token)
    pendingSave.current = null
    setAccount(null)
    uid.current = deviceId.current
    // Drop the account's data from view; the guest device starts clean.
    setSavedItems([])
    setLikedItems([])
  }

  // Real-time news: refetch when region / category / news-language change.
  // On any failure (blocked host, CORS, rate-limit, offline) fetchNews returns
  // null and we fall back to the built-in demo feed — the UI never breaks.
  useEffect(() => {
    let cancelled = false
    setNewsLoading(true)
    fetchNews({ region: country.id, cat, lang: newsLang }).then((res) => {
      if (cancelled) return
      setLiveArts(res)
      setNewsLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [country, cat, newsLang])

  function toast(msg: string) {
    setToastMsg(msg)
    if (toastT.current) clearTimeout(toastT.current)
    toastT.current = setTimeout(() => setToastMsg(''), 2000)
  }
  function toggleSave(a: Article, silent?: boolean) {
    const already = savedItems.some((x) => x.id === a.id)
    // Saving requires an account — gate the *add* (removing is always allowed).
    if (!already && !account) {
      pendingSave.current = a
      setAuthOpen(true)
      return
    }
    setSavedItems((list) => {
      if (list.some((x) => x.id === a.id)) {
        if (!silent) toast(t('removedSaved'))
        removeItem(uid.current, 'saved', a.id)
        return list.filter((x) => x.id !== a.id)
      }
      toast(t('savedLater'))
      saveItem(uid.current, 'saved', a)
      return [a, ...list]
    })
  }
  function toggleLike(a: Article) {
    setLikedItems((list) => {
      if (list.some((x) => x.id === a.id)) {
        removeItem(uid.current, 'liked', a.id)
        return list.filter((x) => x.id !== a.id)
      }
      toast(t('liked'))
      saveItem(uid.current, 'liked', a)
      return [a, ...list]
    })
  }
  function toggleInterest(x: CatId) {
    setInterests((s) => {
      const n = new Set(s)
      if (n.has(x)) n.delete(x)
      else n.add(x)
      return n
    })
  }
  function toggleNotifications() {
    setNotifications((v) => !v)
  }
  function share() {
    toast(t('linkCopied'))
  }
  function open(a: Article) {
    setArticle(a)
    setView('reader')
  }
  function back() {
    setView('home')
    setArticle(null)
  }

  // Demo feed (localized to the news language), used until/unless live news loads.
  const mockArts = useMemo(() => ARTICLES.map(locArticle), [newsLang])
  const usingLive = liveArts !== null
  const arts = usingLive ? liveArts : mockArts

  // Live results already arrive filtered by region + category (server-side);
  // the demo feed is filtered client-side.
  const filtered = useMemo(() => {
    if (usingLive && liveArts) return liveArts
    return mockArts.filter((a) => {
      const okC = country.id === 'world' ? true : a.country.includes(country.id)
      const okCat = cat === 'all' ? true : cat === 'trend' ? !!a.hot : a.cat === cat
      return okC && okCat
    })
  }, [usingLive, liveArts, mockArts, country, cat])

  const ctx: Ctx = {
    theme,
    country,
    cat,
    name,
    handle,
    authEmail: account?.email ?? null,
    saved: savedSet,
    liked: likedSet,
    savedList: savedItems,
    filtered,
    arts,
    scrollEl: scrollRef.current,
    lang,
    newsLang,
    interests,
    notifications,
    streak,
    setLang,
    setNewsLang,
    setName,
    setHandle,
    openAuth: () => setAuthOpen(true),
    signOut,
    toggleSave,
    toggleLike,
    toggleInterest,
    toggleNotifications,
    share,
    open,
    back,
    toast,
    toggleTheme: () => setTheme((x) => (x === 'dark' ? 'light' : 'dark')),
    openSwipe: () => setSwipe(true),
    closeSwipe: () => setSwipe(false),
    openSearch: () => setSearch(true),
    closeSearch: () => setSearch(false),
  }

  const navItems: { id: string; label: string; ico: keyof typeof Icon }[] = [
    { id: 'home', label: t('home'), ico: 'Home' },
    { id: 'search', label: t('discover'), ico: 'Search' },
    { id: 'swipe', label: t('swipe'), ico: 'Bolt' },
    { id: 'saved', label: t('saved'), ico: 'Bookmark' },
    { id: 'profile', label: t('you'), ico: 'User' },
  ]
  function nav(id: string) {
    if (id === 'search') return setSearch(true)
    if (id === 'swipe') return setSwipe(true)
    setView(id as View)
    setArticle(null)
  }

  const unreadAlerts = useMemo(() => alerts.filter((a) => !a.read).length, [alerts])
  function openAlerts() {
    setAlertsOpen(true)
    if (unreadAlerts > 0) {
      // Opening the panel counts as seen: clear locally + persist best-effort.
      setAlerts((prev) => prev.map((a) => ({ ...a, read: true })))
      markAlertsRead(uid.current)
    }
  }

  // ticker headlines (localized)
  const ticker = arts.filter((a) => a.live || a.hot).map((a) => a.title)

  const readerArticle = article
    ? locArticle(ARTICLES.find((x) => x.id === article.id) || article)
    : null

  return (
    <div className="app" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* ---------- TOP BAR ---------- */}
      <header className="topbar">
        <div className="shell topbar-in">
          <div
            onClick={() => {
              setView('home')
              setArticle(null)
            }}
            style={{ cursor: 'pointer' }}
          >
            <Logo />
          </div>
          <nav className="only-d" style={{ gap: 4, marginInlineStart: 10 }}>
            {([['home', t('home')], ['saved', t('saved')]] as const).map(([id, l]) => (
              <button key={id} className={'cat' + (view === id ? ' on' : '')} onClick={() => nav(id)}>
                {l}
              </button>
            ))}
          </nav>
          <div className="grow" />
          <button className="searchbtn only-d" onClick={() => setSearch(true)}>
            <Icon.Search size={17} />
            {t('searchNews')}
            <kbd>⌘K</kbd>
          </button>
          <button className="btn-coral only-d" onClick={() => setSwipe(true)}>
            <Icon.Bolt size={16} />
            {t('swipe')}
          </button>
          <button className="iconbtn only-m" onClick={() => setSearch(true)}>
            <Icon.Search size={18} />
          </button>
          <button className="iconbtn" onClick={() => setLangMenu(true)} title={t('langT')}>
            <Icon.Globe size={18} />
          </button>
          <button className="iconbtn" onClick={ctx.toggleTheme} title={t('themeT')}>
            {theme === 'dark' ? <Icon.Sun size={18} /> : <Icon.Moon size={18} />}
          </button>
          <button className="iconbtn" onClick={openAlerts} title={t('notifT')}>
            <Icon.Bell size={18} />
            {notifications && unreadAlerts > 0 && (
              <span className="badge">{unreadAlerts > 9 ? '9+' : unreadAlerts}</span>
            )}
          </button>
          <button className="only-d" onClick={() => nav('profile')} style={{ marginInlineStart: 2 }}>
            <Avatar name={name || 'You'} size={38} />
          </button>
        </div>
      </header>

      {/* ---------- TICKER ---------- */}
      {view === 'home' && (
        <div className="ticker">
          <div className="ticker-in">
            <span className="ticker-tag">
              <span className="pulse" style={{ width: 7, height: 7, borderRadius: 99, background: '#fff' }} />
              {t('breaking')}
            </span>
            <div className="ticker-track">
              <div className="ticker-move">
                {[...ticker, ...ticker].map((x, i) => (
                  <span className="ticker-item atx" dir="auto" key={i}>
                    <span className="pip" />
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------- SCROLLER ---------- */}
      <main className="scroller noscroll" ref={scrollRef} style={{ flex: 1, overflowY: 'auto' }}>
        <div className="shell">
          {/* filter rows (home only) */}
          {view === 'home' && (
            <div className="filters">
              <div className="eyebrow">
                <Icon.Pin size={14} />
                {t('region') + ' · '}
                <span style={{ color: 'var(--ink)', marginInlineStart: 4 }}>{countryName(country.id)}</span>
                <span className={'feed-status' + (newsLoading ? ' syncing' : usingLive ? ' live' : '')}>
                  <span className="feed-dot" />
                  {newsLoading ? t('syncing') : usingLive ? t('liveFeed') : t('demoFeed')}
                </span>
              </div>
              <div className="chiprow noscroll" style={{ marginBottom: 14 }}>
                {COUNTRIES.map((co) => (
                  <button
                    key={co.id}
                    className={'chip' + (country.id === co.id ? ' on' : '')}
                    onClick={() => setCountry(co)}
                  >
                    <span className="flag">{co.code}</span>
                    {countryShort(co.id)}
                  </button>
                ))}
              </div>
              <div className="chiprow noscroll">
                {CATS.map((ct) => (
                  <button key={ct.id} className={'cat' + (cat === ct.id ? ' on' : '')} onClick={() => setCat(ct.id)}>
                    {catLabel(ct.id)}
                  </button>
                ))}
              </div>
            </div>
          )}
          {/* body */}
          {view === 'home' && (
            <div className="layout">
              <Feed ctx={ctx} />
              <Rail ctx={ctx} />
            </div>
          )}
          {view === 'reader' && readerArticle && <Reader a={readerArticle} ctx={ctx} />}
          {view === 'saved' && (
            <div style={{ padding: '26px 0 130px', maxWidth: 980, margin: '0 auto' }}>
              <Saved ctx={ctx} />
            </div>
          )}
          {view === 'profile' && (
            <div style={{ padding: '26px 0 130px' }}>
              <Profile ctx={ctx} />
            </div>
          )}
        </div>
      </main>

      {/* ---------- BOTTOM NAV (mobile) ---------- */}
      <nav className="botnav">
        {navItems.map((n) => {
          const active =
            (n.id === 'home' && view === 'home') ||
            (n.id === 'saved' && view === 'saved') ||
            (n.id === 'profile' && view === 'profile')
          if (n.id === 'swipe')
            return (
              <button key={n.id} className="nav-i nav-swipe" onClick={() => nav(n.id)}>
                <div className="fab">
                  <Icon.Bolt size={22} />
                </div>
              </button>
            )
          const NavIco = Icon[n.ico]
          return (
            <button key={n.id} className={'nav-i' + (active ? ' on' : '')} onClick={() => nav(n.id)}>
              <NavIco size={22} stroke={active ? 2 : 1.7} />
              <span>{n.label}</span>
            </button>
          )
        })}
      </nav>

      {/* ---------- OVERLAYS ---------- */}
      {swipe && <SwipeMode ctx={ctx} />}
      {search && <SearchOverlay ctx={ctx} />}
      {langMenu && <LangMenu ctx={ctx} close={() => setLangMenu(false)} />}
      {alertsOpen && <AlertsPanel alerts={alerts} close={() => setAlertsOpen(false)} />}
      {authOpen && (
        <AuthModal
          deviceId={deviceId.current}
          reason={pendingSave.current ? 'save' : 'default'}
          onAuthed={onAuthed}
          close={() => setAuthOpen(false)}
        />
      )}
      <Toast msg={toastMsg} />
    </div>
  )
}
