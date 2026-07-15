/* ============ newsify — shared components ============ */
import { useState } from 'react'
import type { CSSProperties } from 'react'
import type { Article, Ctx } from './types'
import { CAT_META } from './data'
import { Icon } from './icons'
import { catLabel, t, tf } from './i18n'

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16)
  let r = (n >> 16) + amt
  let g = ((n >> 8) & 255) + amt
  let b = (n & 255) + amt
  r = Math.max(0, Math.min(255, r))
  g = Math.max(0, Math.min(255, g))
  b = Math.max(0, Math.min(255, b))
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
}

/* deterministic duotone placeholder art keyed to category */
export function ArtPlaceholder({ a, big }: { a: Article; big?: boolean }) {
  const meta = CAT_META[a.cat] || { c: '#5566F0', ico: 'Globe' as const, label: a.cat }
  const Ico = Icon[meta.ico] || Icon.Globe
  const seed = a.id.charCodeAt(1) || 3
  const ang = 110 + ((seed * 23) % 140)
  const bg = `linear-gradient(${ang}deg, ${meta.c} 0%, ${shade(meta.c, -28)} 100%)`
  return (
    <div className="art-ph" style={{ background: bg }}>
      <div
        className="glow"
        style={{
          background: `radial-gradient(circle at ${20 + ((seed * 7) % 60)}% ${30 + ((seed * 5) % 40)}%, rgba(255,255,255,.28), transparent 55%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.1,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)',
          backgroundSize: (big ? 34 : 20) + 'px ' + (big ? 34 : 20) + 'px',
        }}
      />
      <Ico size={big ? 30 : 20} className="ico" stroke={1.6} />
      <div className="wm">newsify</div>
    </div>
  )
}

/* Cover art: real thumbnail from a live source when available, else generated art. */
export function Art({ a, big }: { a: Article; big?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (a.image && !failed) {
    return (
      <img
        className="art-img"
        src={a.image}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    )
  }
  return <ArtPlaceholder a={a} big={big} />
}

export function Tag({ cat }: { cat: string }) {
  const m = CAT_META[cat]
  if (!m) return null
  return (
    <span className="tag" style={{ background: m.c + '1f', color: m.c }}>
      <span className="swatch" style={{ background: m.c }} />
      {catLabel(cat)}
    </span>
  )
}

export function Logo({ small }: { small?: boolean }) {
  return (
    <div className="logo">
      <div className="mark">n</div>
      <div>
        <div>
          newsify<span className="dot">.</span>
        </div>
        {!small && <div className="sub">{t('logoSub')}</div>}
      </div>
    </div>
  )
}

export function Avatar({ name, size = 38 }: { name: string; size?: number }) {
  const colors = ['#5566F0', '#FF4536', '#1FAE6B', '#8B5CF6', '#F0A41F', '#EC4899']
  const c = colors[name.charCodeAt(0) % colors.length]
  const init = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
  return (
    <div className="av" style={{ background: c, width: size, height: size, fontSize: size * 0.38 }}>
      {init}
    </div>
  )
}

/* card action buttons (save / like / share) */
export function CardActions({ a, ctx, compact }: { a: Article; ctx: Ctx; compact?: boolean }) {
  const saved = ctx.saved.has(a.id)
  const liked = ctx.liked.has(a.id)
  return (
    <div className="cardact" onClick={(e) => e.stopPropagation()}>
      <button
        className={'act' + (liked ? ' liked' : '')}
        title={t('likeT')}
        onClick={() => ctx.toggleLike(a.id)}
      >
        {liked ? <Icon.HeartF size={17} /> : <Icon.Heart size={17} />}
      </button>
      <button
        className={'act' + (saved ? ' saved' : '')}
        title={saved ? t('savedT') : t('saveT')}
        onClick={() => ctx.toggleSave(a.id)}
      >
        {saved ? <Icon.BookmarkF size={17} /> : <Icon.Bookmark size={17} />}
      </button>
      {!compact && (
        <button className="act" title={t('shareT')} onClick={() => ctx.share(a)}>
          <Icon.Share size={16} />
        </button>
      )}
    </div>
  )
}

export function Meta({ a, withActions, ctx }: { a: Article; withActions?: boolean; ctx: Ctx }) {
  return (
    <div className="cmeta">
      <span className="src">{a.src}</span>
      <span className="dotsep" />
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <Icon.Clock size={13} />
        {a.t}
      </span>
      <span className="dotsep" />
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <Icon.Eye size={13} />
        {a.views}
      </span>
      {withActions && <CardActions a={a} ctx={ctx} compact />}
    </div>
  )
}

/* horizontal list card */
export function ListCard({ a, ctx }: { a: Article; ctx: Ctx }) {
  return (
    <article className="card lcard fade" onClick={() => ctx.open(a)}>
      <div className="art">
        {a.live && (
          <span className="badge-live badge-abs">
            <span className="pulse" />
            {t('live')}
          </span>
        )}
        <Art a={a} />
      </div>
      <div className="cbody">
        <Tag cat={a.cat} />
        <h3 dir="auto" className="atx">
          {a.title}
        </h3>
        <p dir="auto" className="atx">
          {a.summary}
        </p>
        <Meta a={a} withActions ctx={ctx} />
      </div>
    </article>
  )
}

/* tall grid card */
export function TallCard({ a, ctx }: { a: Article; ctx: Ctx }) {
  return (
    <article className="card tcard fade" onClick={() => ctx.open(a)}>
      <div className="art">
        {a.live && (
          <span className="badge-live badge-abs">
            <span className="pulse" />
            {t('live')}
          </span>
        )}
        <Art a={a} />
      </div>
      <div className="cbody">
        <Tag cat={a.cat} />
        <h3 dir="auto" className="atx">
          {a.title}
        </h3>
        <p dir="auto" className="atx">
          {a.summary}
        </p>
        <Meta a={a} withActions ctx={ctx} />
      </div>
    </article>
  )
}

/* big hero */
export function Hero({ a, ctx }: { a: Article; ctx: Ctx }) {
  const glassBtn: CSSProperties = {
    width: 38,
    height: 38,
    background: 'rgba(255,255,255,.14)',
    borderColor: 'rgba(255,255,255,.2)',
    color: '#fff',
    backdropFilter: 'blur(4px)',
  }
  return (
    <article className="hero fade" onClick={() => ctx.open(a)}>
      <div className="art">
        <Art a={a} big />
      </div>
      <div className="scrim" />
      <div className="body">
        <div style={{ display: 'flex', gap: 9, alignItems: 'center', marginBottom: 4 }}>
          {a.live && (
            <span className="badge-live">
              <span className="pulse" />
              {t('live')}
            </span>
          )}
          <span
            className="tag"
            style={{ background: 'rgba(255,255,255,.16)', color: '#fff', backdropFilter: 'blur(4px)' }}
          >
            <span className="swatch" style={{ background: CAT_META[a.cat]?.c }} />
            {catLabel(a.cat)}
          </span>
        </div>
        <h1 dir="auto" className="atx">
          {a.title}
        </h1>
        <p dir="auto" className="atx">
          {a.summary}
        </p>
        <div className="meta">
          <strong style={{ fontWeight: 700 }}>{a.src}</strong>
          <span className="dotsep" style={{ background: 'rgba(255,255,255,.6)' }} />
          {tf('timeAgo', { t: a.t })}
          <span className="dotsep" style={{ background: 'rgba(255,255,255,.6)' }} />
          {tf('minRead', { n: a.read })}
          <div
            style={{ marginInlineStart: 'auto', display: 'flex', gap: 8 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="iconbtn" style={glassBtn} onClick={() => ctx.toggleSave(a.id)}>
              {ctx.saved.has(a.id) ? <Icon.BookmarkF size={17} /> : <Icon.Bookmark size={17} />}
            </button>
            <button className="iconbtn" style={glassBtn} onClick={() => ctx.share(a)}>
              <Icon.Share size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export function Toast({ msg }: { msg: string }) {
  return (
    <div className={'toast' + (msg ? ' show' : '')}>
      {msg && <Icon.Check size={16} />}
      {msg || ''}
    </div>
  )
}
