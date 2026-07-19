/* ============ newsify — screens ============ */
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import type { Article, CatId, Ctx, IconName, LangId } from './types'
import { Icon } from './icons'
import { I18N_LANGS, catLabel, countryName, paraT, t, tf, tList } from './i18n'
import { Art, Avatar, Hero, ListCard, Tag, TallCard } from './components'

/* ---------------- FEED ---------------- */
export function Feed({ ctx }: { ctx: Ctx }) {
  const list = ctx.filtered
  if (!list.length) return <EmptyState icon="Search" title={t('nothingHere')} sub={t('tryAnother')} />
  const hero = list.find((a) => a.hot) || list[0]
  const rest = list.filter((a) => a.id !== hero.id)
  const top = rest.slice(0, 4)
  const latest = rest.slice(4)
  return (
    <div className="fade">
      <Hero a={hero} ctx={ctx} />
      {top.length > 0 && (
        <div style={{ marginTop: 26 }}>
          <div className="section-head">
            <h2>{ctx.cat === 'all' ? t('topStories') : catLabel(ctx.cat)}</h2>
            <span className="more">{t('seeAll')}</span>
          </div>
          <div className="grid2">
            {top.map((a) => (
              <TallCard key={a.id} a={a} ctx={ctx} />
            ))}
          </div>
        </div>
      )}
      {latest.length > 0 && (
        <div style={{ marginTop: 30 }}>
          <div className="section-head">
            <h2>{t('latest')}</h2>
            <span className="more">{ctx.cat === 'all' ? t('updatedLive') : t('updatedNow')}</span>
          </div>
          <div className="feed">
            {latest.map((a) => (
              <ListCard key={a.id} a={a} ctx={ctx} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------------- RIGHT RAIL ---------------- */
export function Rail({ ctx }: { ctx: Ctx }) {
  const trending = ctx.arts.filter((a) => a.hot).slice(0, 5)
  const live = ctx.arts.filter((a) => a.live).slice(0, 4)
  return (
    <aside className="rail">
      <div className="panel">
        <div className="panel-h" style={{ color: 'var(--coral)' }}>
          <Icon.Fire size={17} />
          {t('trendingNow')}
        </div>
        {trending.map((a, i) => (
          <div className="trend-item" key={a.id} onClick={() => ctx.open(a)}>
            <span className="rank">{'0' + (i + 1)}</span>
            <div>
              <h4 dir="auto" className="atx">
                {a.title}
              </h4>
              <div className="mini">{a.src + ' · ' + a.views + ' ' + t('reading')}</div>
            </div>
          </div>
        ))}
      </div>
      {live.length > 0 && (
        <div className="panel">
          <div className="panel-h" style={{ color: 'var(--live)' }}>
            <span
              className="pulse"
              style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--live)', animation: 'pulse 1.4s infinite' }}
            />
            {t('liveCoverage')}
          </div>
          {live.map((a) => (
            <div className="live-row" key={a.id} onClick={() => ctx.open(a)}>
              <div className="thumb">
                <Art a={a} />
              </div>
              <h4 dir="auto" className="atx">
                {a.title}
              </h4>
            </div>
          ))}
        </div>
      )}
      <div className="panel" style={{ background: 'var(--ink)', color: 'var(--bg)', borderColor: 'var(--ink)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8 }}>
          <Icon.Bolt size={19} />
          <strong style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-.02em' }}>{t('swipeMode')}</strong>
        </div>
        <p style={{ fontSize: 13.5, lineHeight: 1.5, opacity: 0.8, margin: '0 0 14px' }}>{t('swipePromo')}</p>
        <button className="btn-coral" style={{ width: '100%', justifyContent: 'center' }} onClick={ctx.openSwipe}>
          <Icon.Bolt size={16} />
          {t('startSwiping')}
        </button>
      </div>
    </aside>
  )
}

/* ---------------- READER ---------------- */
export function Reader({ a, ctx }: { a: Article; ctx: Ctx }) {
  const [prog, setProg] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ctx.scrollEl
    if (!el) return
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight
      setProg(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0)
    }
    el.addEventListener('scroll', onScroll)
    onScroll()
    return () => el.removeEventListener('scroll', onScroll)
  }, [a.id, ctx.scrollEl])
  const saved = ctx.saved.has(a.id)
  const liked = ctx.liked.has(a.id)
  const related = ctx.arts.filter((x) => x.cat === a.cat && x.id !== a.id).slice(0, 2)
  return (
    <div ref={ref}>
      <div className="progressbar" style={{ width: prog + '%' }} />
      <div className="readbar">
        <button className="btn-ghost" onClick={ctx.back}>
          <Icon.ArrowL size={17} />
          {t('back')}
        </button>
        <div className="grow" />
        <button className="iconbtn" onClick={() => ctx.toast(t('listening'))} title="Listen">
          <Icon.Listen size={18} />
        </button>
        <button
          className="iconbtn"
          style={liked ? { color: 'var(--coral)' } : undefined}
          onClick={() => ctx.toggleLike(a)}
        >
          {liked ? <Icon.HeartF size={18} /> : <Icon.Heart size={18} />}
        </button>
        <button
          className="iconbtn"
          style={saved ? { color: 'var(--coral)' } : undefined}
          onClick={() => ctx.toggleSave(a)}
        >
          {saved ? <Icon.BookmarkF size={18} /> : <Icon.Bookmark size={18} />}
        </button>
        <button className="btn-coral" onClick={() => ctx.share(a)}>
          <Icon.Share size={15} />
          {t('share')}
        </button>
      </div>
      <div className="reader fade">
        <div style={{ display: 'flex', gap: 9, alignItems: 'center', marginBottom: 14 }}>
          {a.live && (
            <span className="badge-live">
              <span className="pulse" />
              {t('live')}
            </span>
          )}
          <Tag cat={a.cat} />
          <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500 }}>{tf('minRead', { n: a.read })}</span>
        </div>
        <h1 dir="auto" className="atx">
          {a.title}
        </h1>
        <p className="lede atx" dir="auto">
          {a.summary}
        </p>
        <div className="reader-hero">
          <Art a={a} big />
        </div>
        <div className="byline">
          <Avatar name={a.src} size={42} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>{a.src}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>{tf('reportedLine', { t: a.t, v: a.views })}</div>
          </div>
          <div className="grow" />
          <button className="btn-ghost" onClick={() => ctx.toast(tf('followingSrc', { s: a.src }))}>
            <Icon.Plus size={15} />
            {t('follow')}
          </button>
        </div>
        <div className="prose">
          {a.body[0] && (
            <p dir="auto" className="atx">
              {a.body[0]}
            </p>
          )}
          {a.summary && (
            <p className="pull atx" dir="auto">
              {'“' + a.summary + '”'}
            </p>
          )}
          {a.body[1] && (
            <p dir="auto" className="atx">
              {a.body[1]}
            </p>
          )}
          {a.url ? (
            // Live article: link out to the source rather than fabricating filler copy.
            <p style={{ margin: '4px 0 0' }}>
              <a
                className="btn-coral"
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                {t('readFull')}
                <Icon.Share size={15} />
              </a>
            </p>
          ) : (
            <>
              {a.body[2] && <h3>{t('whatNext')}</h3>}
              {a.body[2] && (
                <p dir="auto" className="atx">
                  {a.body[2]}
                </p>
              )}
              <p dir="auto" className="atx">
                {paraT(a.id.charCodeAt(1) + 4)}
              </p>
            </>
          )}
        </div>
        {related.length > 0 && (
          <div style={{ marginTop: 36 }}>
            <div className="section-head">
              <h2>{t('related')}</h2>
            </div>
            <div className="feed">
              {related.map((r) => (
                <ListCard key={r.id} a={r} ctx={ctx} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- SWIPE MODE ---------------- */
export function SwipeMode({ ctx }: { ctx: Ctx }) {
  const deck = ctx.filtered.length ? ctx.filtered : ctx.arts
  const [i, setI] = useState(0)
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false })
  const start = useRef<{ x: number; y: number } | null>(null)
  const done = i >= deck.length

  function advance(dir: number, save: boolean) {
    const a = deck[i]
    if (save && a) ctx.toggleSave(a, true)
    setDrag({ x: dir * 600, y: 0, active: false })
    setTimeout(() => {
      setDrag({ x: 0, y: 0, active: false })
      setI((v) => v + 1)
    }, 220)
  }
  function onDown(ev: ReactPointerEvent<HTMLDivElement>) {
    start.current = { x: ev.clientX, y: ev.clientY }
    setDrag((d) => ({ ...d, active: true }))
    ev.currentTarget.setPointerCapture?.(ev.pointerId)
  }
  function onMove(ev: ReactPointerEvent<HTMLDivElement>) {
    if (!start.current) return
    setDrag({ x: ev.clientX - start.current.x, y: ev.clientY - start.current.y, active: true })
  }
  function onUp() {
    if (!start.current) return
    const dx = drag.x
    start.current = null
    if (dx > 110) advance(1, true)
    else if (dx < -110) advance(-1, false)
    else setDrag({ x: 0, y: 0, active: false })
  }
  const a = deck[i]
  const next = deck[i + 1]
  const rot = drag.x / 18
  const saveOp = Math.max(0, Math.min(1, drag.x / 110))
  const skipOp = Math.max(0, Math.min(1, -drag.x / 110))

  return (
    <div className="swipe-stage">
      <div className="swipe-top">
        <button className="iconbtn" onClick={ctx.closeSwipe}>
          <Icon.Close size={18} />
        </button>
        {deck.slice(0, 12).map((_, k) => (
          <div className="seg" key={k}>
            <b style={{ width: k < i ? '100%' : k === i ? '40%' : '0%' }} />
          </div>
        ))}
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--muted)', minWidth: 44, textAlign: 'right' }}>
          {Math.min(i + 1, deck.length) + '/' + deck.length}
        </div>
      </div>
      <div className="swipe-area">
        {done ? (
          <div className="empty">
            <div className="ico">
              <Icon.Check size={28} />
            </div>
            <h3>{t('caughtUp')}</h3>
            <p>{t('everyBrief')}</p>
            <button className="btn-coral" style={{ margin: '18px auto 0' }} onClick={() => setI(0)}>
              {t('startOver')}
            </button>
          </div>
        ) : (
          <>
            {next && (
              <div
                className="swipe-card"
                key="next"
                style={{ transform: 'scale(.94) translateY(14px)', filter: 'brightness(.96)', zIndex: 1 }}
              >
                <div className="art">
                  <Art a={next} big />
                </div>
                <div className="sbody">
                  <Tag cat={next.cat} />
                  <h2 dir="auto" className="atx">
                    {next.title}
                  </h2>
                </div>
              </div>
            )}
            <div
              className="swipe-card"
              key={a.id}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              style={{
                zIndex: 2,
                transform: `translate(${drag.x}px, ${drag.y}px) rotate(${rot}deg)`,
                transition: drag.active ? 'none' : 'transform .25s var(--ease)',
              }}
            >
              <div className="swipe-stamp stamp-save" style={{ opacity: saveOp }}>
                {t('saveStamp')}
              </div>
              <div className="swipe-stamp stamp-skip" style={{ opacity: skipOp }}>
                {t('skipStamp')}
              </div>
              <div className="art">
                {a.live && (
                  <span className="badge-live badge-abs">
                    <span className="pulse" />
                    {t('live')}
                  </span>
                )}
                <Art a={a} big />
              </div>
              <div className="sbody">
                <Tag cat={a.cat} />
                <h2 dir="auto" className="atx">
                  {a.title}
                </h2>
                <p dir="auto" className="atx">
                  {a.summary}
                </p>
                <div className="cmeta" style={{ marginTop: 14 }}>
                  <span className="src">{a.src}</span>
                  <span className="dotsep" />
                  {a.t}
                  <span className="dotsep" />
                  {tf('minShort', { n: a.read })}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      {!done && (
        <div className="swipe-actions">
          <button className="big skip" onClick={() => advance(-1, false)} title={t('skipStamp')}>
            <Icon.Close size={24} />
          </button>
          <button className="big save" onClick={() => advance(1, true)} title={t('saveT')}>
            <Icon.BookmarkF size={26} />
          </button>
          <button
            className="big open"
            onClick={() => {
              ctx.closeSwipe()
              ctx.open(a)
            }}
            title="Read"
          >
            <Icon.Eye size={24} />
          </button>
        </div>
      )}
    </div>
  )
}

/* ---------------- SAVED ---------------- */
export function Saved({ ctx }: { ctx: Ctx }) {
  // Rendered from persisted payloads so saved stories survive feed changes & sessions.
  const list = ctx.savedList
  return (
    <div className="fade">
      <h1 className="page-title">{t('saved')}</h1>
      <p className="page-sub">{list.length ? tf('savedSub', { n: list.length }) : t('readingList')}</p>
      {list.length ? (
        <div className="grid2">
          {list.map((a) => (
            <TallCard key={a.id} a={a} ctx={ctx} />
          ))}
        </div>
      ) : (
        <EmptyState icon="Bookmark" title={t('noSavedTitle')} sub={t('noSavedSub')} />
      )}
    </div>
  )
}

/* ---------------- PROFILE ---------------- */
export function Profile({ ctx }: { ctx: Ctx }) {
  const interests: CatId[] = ['world', 'ai', 'climate', 'sport', 'biz', 'culture']
  const picked = ctx.interests
  const langChips = (cur: LangId, set: (l: LangId) => void) => (
    <div style={{ display: 'flex', gap: 6 }}>
      {I18N_LANGS.map((l) => (
        <button
          key={l.id}
          className={'chip' + (cur === l.id ? ' on' : '')}
          style={{ height: 34, padding: '0 13px' }}
          onClick={() => set(l.id)}
        >
          {l.native}
        </button>
      ))}
    </div>
  )
  const stats: [string, number][] = [
    [t('statSaved'), ctx.saved.size],
    [t('statLiked'), ctx.liked.size],
    [t('streak'), ctx.streak],
  ]
  return (
    <div className="fade" style={{ maxWidth: 720, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '8px 0 24px' }}>
        <Avatar name={ctx.name || 'You'} size={72} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <input
            className="profile-name"
            value={ctx.name}
            placeholder={t('yourName')}
            aria-label={t('yourName')}
            maxLength={120}
            onChange={(e) => ctx.setName(e.target.value)}
          />
          <div style={{ color: 'var(--muted)', fontSize: 14.5, display: 'flex', alignItems: 'center', gap: 2 }}>
            <span>@</span>
            <input
              className="profile-handle"
              value={ctx.handle}
              placeholder={t('yourHandle')}
              aria-label={t('yourHandle')}
              maxLength={80}
              onChange={(e) => ctx.setHandle(e.target.value.replace(/^@+/, ''))}
            />
            <span style={{ whiteSpace: 'nowrap' }}>· {t('readerSince')}</span>
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 24 }}>
        {stats.map(([k, v]) => (
          <div key={k} className="panel" style={{ textAlign: 'center', padding: '18px 10px' }}>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-.03em' }}>{v}</div>
            <div style={{ fontSize: 12.5, color: 'var(--muted)', fontWeight: 600, marginTop: 2 }}>{k}</div>
          </div>
        ))}
      </div>
      <div className="panel" style={{ marginBottom: 16 }}>
        <div className="panel-h">
          <Icon.Sparkle size={16} />
          {t('yourInterests')}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
          {interests.map((x) => (
            <button key={x} className={'chip' + (picked.has(x) ? ' on' : '')} onClick={() => ctx.toggleInterest(x)}>
              {picked.has(x) && <Icon.Check size={14} />}
              {catLabel(x)}
            </button>
          ))}
        </div>
      </div>
      <div className="panel">
        <div className="panel-h">
          <Icon.Settings size={16} />
          {t('preferences')}
        </div>
        <PrefRow
          label={t('appearance')}
          value={ctx.theme === 'dark' ? t('dark') : t('light')}
          control={
            <button className="btn-ghost" onClick={ctx.toggleTheme}>
              {ctx.theme === 'dark' ? <Icon.Moon size={16} /> : <Icon.Sun size={16} />}
              {ctx.theme === 'dark' ? t('dark') : t('light')}
            </button>
          }
        />
        <PrefRow
          label={t('appLang')}
          value={I18N_LANGS.find((l) => l.id === ctx.lang)?.native || ''}
          control={langChips(ctx.lang, ctx.setLang)}
        />
        <PrefRow
          label={t('newsLang')}
          value={I18N_LANGS.find((l) => l.id === ctx.newsLang)?.native || ''}
          control={langChips(ctx.newsLang, ctx.setNewsLang)}
        />
        <PrefRow
          label={t('defaultRegion')}
          value={countryName(ctx.country.id)}
          control={
            <div className="chip on" style={{ height: 36 }}>
              <Icon.Pin size={14} />
              {countryName(ctx.country.id)}
            </div>
          }
        />
        <PrefRow
          label={t('dailyBrief')}
          value={ctx.notifications ? t('notifOn') : t('notifOff')}
          last
          control={
            <button
              role="switch"
              aria-checked={ctx.notifications}
              onClick={ctx.toggleNotifications}
              style={{
                width: 46,
                height: 26,
                borderRadius: 99,
                background: ctx.notifications ? 'var(--coral)' : 'var(--line)',
                position: 'relative',
                transition: 'background .18s var(--ease)',
                padding: 0,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 3,
                  insetInlineStart: ctx.notifications ? 23 : 3,
                  width: 20,
                  height: 20,
                  borderRadius: 99,
                  background: '#fff',
                  transition: 'inset-inline-start .18s var(--ease)',
                }}
              />
            </button>
          }
        />
      </div>
      <div className="panel" style={{ marginTop: 16 }}>
        <div className="panel-h">
          <Icon.User size={16} />
          {t('you')}
        </div>
        {ctx.authEmail ? (
          <div className="acct-row">
            <div className="acct-info">
              <div className="acct-label">{t('signedInAs')}</div>
              <div className="acct-email">{ctx.authEmail}</div>
            </div>
            <button className="btn-ghost" onClick={ctx.signOut}>
              {t('signOut')}
            </button>
          </div>
        ) : (
          <div className="acct-row">
            <div className="acct-info">
              <div className="acct-email">{t('authSub')}</div>
            </div>
            <button className="btn-coral" onClick={ctx.openAuth}>
              {t('signInCta')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function PrefRow({
  label,
  value,
  control,
  last,
}: {
  label: string
  value: string
  control: ReactNode
  last?: boolean
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '13px 0',
        borderBottom: last ? 'none' : '1px solid var(--line-2)',
      }}
    >
      <div>
        <div style={{ fontWeight: 600, fontSize: 14.5 }}>{label}</div>
        <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{value}</div>
      </div>
      <div className="grow" />
      {control}
    </div>
  )
}

/* ---------------- SEARCH OVERLAY ---------------- */
export function SearchOverlay({ ctx }: { ctx: Ctx }) {
  const [q, setQ] = useState('')
  const inp = useRef<HTMLInputElement>(null)
  useEffect(() => {
    inp.current?.focus()
  }, [])
  const res = q.trim()
    ? ctx.arts
        .filter((a) =>
          (a.title + ' ' + a.summary + ' ' + a.src + ' ' + catLabel(a.cat)).toLowerCase().includes(q.toLowerCase()),
        )
        .slice(0, 8)
    : []
  const suggestions = tList('suggestions')
  const ellipsis: CSSProperties = {
    fontWeight: 600,
    fontSize: 14.5,
    lineHeight: 1.25,
    marginBottom: 3,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  }
  return (
    <div className="search-overlay" onClick={ctx.closeSearch}>
      <div className="search-panel" onClick={(ev) => ev.stopPropagation()}>
        <div className="search-input">
          <Icon.Search size={22} style={{ color: 'var(--muted)' }} />
          <input
            ref={inp}
            value={q}
            onChange={(ev) => setQ(ev.target.value)}
            placeholder={t('searchPlaceholder')}
            dir="auto"
          />
          <button className="iconbtn" style={{ width: 34, height: 34 }} onClick={ctx.closeSearch}>
            <Icon.Close size={16} />
          </button>
        </div>
        <div className="search-results">
          {!q.trim() ? (
            <div style={{ padding: '8px 14px 16px' }}>
              <div className="eyebrow" style={{ marginBottom: 12 }}>
                {t('trendingSearches')}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                {suggestions.map((s) => (
                  <button key={s} className="chip" onClick={() => setQ(s)}>
                    <Icon.Search size={14} />
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : res.length ? (
            res.map((a) => (
              <div
                className="sresult"
                key={a.id}
                onClick={() => {
                  ctx.closeSearch()
                  ctx.open(a)
                }}
              >
                <div className="thumb">
                  <Art a={a} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div dir="auto" className="atx" style={ellipsis}>
                    {a.title}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{catLabel(a.cat) + ' · ' + a.src}</div>
                </div>
              </div>
            ))
          ) : (
            <div className="empty" style={{ padding: '40px 20px' }}>
              <h3>{tf('noResults', { q })}</h3>
              <p>{t('tryDifferent')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function EmptyState({ icon, title, sub }: { icon: IconName; title: string; sub: string }) {
  const Ico = Icon[icon] || Icon.Search
  return (
    <div className="empty">
      <div className="ico">
        <Ico size={28} />
      </div>
      <h3>{title}</h3>
      <p>{sub}</p>
    </div>
  )
}
