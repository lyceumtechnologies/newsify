/* ============ newsify — shared components ============ */
const { useState, useEffect, useRef, useCallback } = React;
const hh = React.createElement;

/* deterministic duotone placeholder art keyed to category */
function ArtPlaceholder({ a, big }) {
  const meta = CAT_META[a.cat] || { c: '#5566F0', ico: 'Globe', label: a.cat };
  const Ico = Icon[meta.ico] || Icon.Globe;
  // derive a second hue by rotating
  const seed = a.id.charCodeAt(1) || 3;
  const ang = 110 + (seed * 23) % 140;
  const bg = `linear-gradient(${ang}deg, ${meta.c} 0%, ${shade(meta.c,-28)} 100%)`;
  return hh('div', { className: 'art-ph', style: { background: bg } },
    hh('div', { className: 'glow', style: {
      background: `radial-gradient(circle at ${20+(seed*7)%60}% ${30+(seed*5)%40}%, rgba(255,255,255,.28), transparent 55%)` } }),
    // subtle grid texture
    hh('div', { style: { position:'absolute', inset:0, opacity:.10,
      backgroundImage:'linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)',
      backgroundSize:(big?34:20)+'px '+(big?34:20)+'px' } }),
    hh(Ico, { size: big ? 30 : 20, className: 'ico', stroke: 1.6 }),
    hh('div', { className: 'wm' }, 'newsify')
  );
}
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
  r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function Tag({ cat }) {
  const m = CAT_META[cat]; if (!m) return null;
  return hh('span', { className: 'tag', style: { background: m.c + '1f', color: m.c } },
    hh('span', { className: 'swatch', style: { background: m.c } }), catLabel(cat));
}

function Logo({ small }) {
  return hh('div', { className: 'logo' },
    hh('div', { className: 'mark' }, 'n'),
    hh('div', null,
      hh('div', null, 'newsify', hh('span', { className: 'dot' }, '.')),
      !small && hh('div', { className: 'sub' }, t('logoSub'))
    )
  );
}

function Avatar({ name, size = 38 }) {
  const colors = ['#5566F0','#FF4536','#1FAE6B','#8B5CF6','#F0A41F','#EC4899'];
  const c = colors[(name.charCodeAt(0)) % colors.length];
  const init = name.split(' ').map(w => w[0]).slice(0,2).join('');
  return hh('div', { className: 'av', style: { background: c, width: size, height: size, fontSize: size*.38 } }, init);
}

/* card action buttons (save / like / share) */
function CardActions({ a, ctx, compact }) {
  const saved = ctx.saved.has(a.id);
  const liked = ctx.liked.has(a.id);
  return hh('div', { className: 'cardact', onClick: e => e.stopPropagation() },
    hh('button', { className: 'act' + (liked ? ' liked' : ''), title: t('likeT'),
      onClick: () => ctx.toggleLike(a.id) },
      hh(liked ? Icon.HeartF : Icon.Heart, { size: 17 })),
    hh('button', { className: 'act' + (saved ? ' saved' : ''), title: saved ? t('savedT') : t('saveT'),
      onClick: () => ctx.toggleSave(a.id) },
      hh(saved ? Icon.BookmarkF : Icon.Bookmark, { size: 17 })),
    !compact && hh('button', { className: 'act', title: t('shareT'), onClick: () => ctx.share(a) },
      hh(Icon.Share, { size: 16 }))
  );
}

function Meta({ a, withActions, ctx }) {
  return hh('div', { className: 'cmeta' },
    hh('span', { className: 'src' }, a.src),
    hh('span', { className: 'dotsep' }),
    hh('span', { style:{display:'inline-flex',alignItems:'center',gap:4} }, hh(Icon.Clock,{size:13}), a.t),
    hh('span', { className: 'dotsep' }),
    hh('span', { style:{display:'inline-flex',alignItems:'center',gap:4} }, hh(Icon.Eye,{size:13}), a.views),
    withActions && hh(CardActions, { a, ctx, compact: true })
  );
}

/* horizontal list card */
function ListCard({ a, ctx }) {
  return hh('article', { className: 'card lcard fade', onClick: () => ctx.open(a) },
    hh('div', { className: 'art' },
      a.live && hh('span', { className: 'badge-live badge-abs' }, hh('span',{className:'pulse'}), t('live')),
      hh(ArtPlaceholder, { a })),
    hh('div', { className: 'cbody' },
      hh(Tag, { cat: a.cat }),
      hh('h3', { dir: 'auto', className: 'atx' }, a.title),
      hh('p', { dir: 'auto', className: 'atx' }, a.summary),
      hh(Meta, { a, withActions: true, ctx })
    )
  );
}

/* tall grid card */
function TallCard({ a, ctx }) {
  return hh('article', { className: 'card tcard fade', onClick: () => ctx.open(a) },
    hh('div', { className: 'art' },
      a.live && hh('span', { className: 'badge-live badge-abs' }, hh('span',{className:'pulse'}), t('live')),
      hh(ArtPlaceholder, { a })),
    hh('div', { className: 'cbody' },
      hh(Tag, { cat: a.cat }),
      hh('h3', { dir: 'auto', className: 'atx' }, a.title),
      hh('p', { dir: 'auto', className: 'atx' }, a.summary),
      hh(Meta, { a, withActions: true, ctx })
    )
  );
}

/* big hero */
function Hero({ a, ctx }) {
  return hh('article', { className: 'hero fade', onClick: () => ctx.open(a) },
    hh('div', { className: 'art' }, hh(ArtPlaceholder, { a, big: true })),
    hh('div', { className: 'scrim' }),
    hh('div', { className: 'body' },
      hh('div', { style:{display:'flex',gap:9,alignItems:'center',marginBottom:4} },
        a.live && hh('span', { className: 'badge-live' }, hh('span',{className:'pulse'}), t('live')),
        hh('span', { className: 'tag', style:{ background:'rgba(255,255,255,.16)', color:'#fff', backdropFilter:'blur(4px)' } },
          hh('span',{className:'swatch',style:{background:(CAT_META[a.cat]||{}).c}}), catLabel(a.cat))),
      hh('h1', { dir: 'auto', className: 'atx' }, a.title),
      hh('p', { dir: 'auto', className: 'atx' }, a.summary),
      hh('div', { className: 'meta' },
        hh('strong', { style:{fontWeight:700} }, a.src),
        hh('span', { className: 'dotsep', style:{background:'rgba(255,255,255,.6)'} }),
        tf('timeAgo', { t: a.t }),
        hh('span', { className: 'dotsep', style:{background:'rgba(255,255,255,.6)'} }),
        tf('minRead', { n: a.read }),
        hh('div', { style:{marginInlineStart:'auto',display:'flex',gap:8}, onClick:e=>e.stopPropagation() },
          hh('button', { className:'iconbtn', style:{width:38,height:38,background:'rgba(255,255,255,.14)',borderColor:'rgba(255,255,255,.2)',color:'#fff', backdropFilter:'blur(4px)'}, onClick:()=>ctx.toggleSave(a.id) },
            hh(ctx.saved.has(a.id)?Icon.BookmarkF:Icon.Bookmark,{size:17})),
          hh('button', { className:'iconbtn', style:{width:38,height:38,background:'rgba(255,255,255,.14)',borderColor:'rgba(255,255,255,.2)',color:'#fff', backdropFilter:'blur(4px)'}, onClick:()=>ctx.share(a) },
            hh(Icon.Share,{size:16}))
        )
      )
    )
  );
}

function Toast({ msg }) {
  return hh('div', { className: 'toast' + (msg ? ' show' : '') },
    msg && hh(Icon.Check, { size: 16 }), msg || '');
}

Object.assign(window, { ArtPlaceholder, Tag, Logo, Avatar, CardActions, Meta, ListCard, TallCard, Hero, Toast });
