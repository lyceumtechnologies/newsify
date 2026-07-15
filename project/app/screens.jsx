/* ============ newsify — screens ============ */
const { useState: uS, useEffect: uE, useRef: uR } = React;
const e = React.createElement;

/* ---------------- FEED ---------------- */
function Feed({ ctx }) {
  const list = ctx.filtered;
  if (!list.length) return e(EmptyState, { icon: 'Search', title: t('nothingHere'), sub: t('tryAnother') });
  const hero = list.find(a => a.hot) || list[0];
  const rest = list.filter(a => a.id !== hero.id);
  const top = rest.slice(0, 4);
  const latest = rest.slice(4);
  return e('div', { className: 'fade' },
    e(Hero, { a: hero, ctx }),
    top.length > 0 && e('div', { style: { marginTop: 26 } },
      e('div', { className: 'section-head' },
        e('h2', null, ctx.cat === 'all' ? t('topStories') : catLabel(ctx.cat)),
        e('span', { className: 'more' }, t('seeAll'))),
      e('div', { className: 'grid2' }, top.map(a => e(TallCard, { key: a.id, a, ctx })))
    ),
    latest.length > 0 && e('div', { style: { marginTop: 30 } },
      e('div', { className: 'section-head' }, e('h2', null, t('latest')),
        e('span', { className: 'more' }, ctx.cat === 'all' ? t('updatedLive') : t('updatedNow'))),
      e('div', { className: 'feed' }, latest.map(a => e(ListCard, { key: a.id, a, ctx })))
    )
  );
}

/* ---------------- RIGHT RAIL ---------------- */
function Rail({ ctx }) {
  const trending = ctx.arts.filter(a => a.hot).slice(0, 5);
  const live = ctx.arts.filter(a => a.live).slice(0, 4);
  return e('aside', { className: 'rail' },
    e('div', { className: 'panel' },
      e('div', { className: 'panel-h', style: { color: 'var(--coral)' } }, e(Icon.Fire, { size: 17 }), t('trendingNow')),
      trending.map((a, i) => e('div', { className: 'trend-item', key: a.id, onClick: () => ctx.open(a) },
        e('span', { className: 'rank' }, '0' + (i + 1)),
        e('div', null, e('h4', { dir: 'auto', className: 'atx' }, a.title),
          e('div', { className: 'mini' }, a.src + ' · ' + a.views + ' ' + t('reading')))
      ))
    ),
    live.length > 0 && e('div', { className: 'panel' },
      e('div', { className: 'panel-h', style: { color: 'var(--live)' } },
        e('span', { className: 'pulse', style: { width: 8, height: 8, borderRadius: 99, background: 'var(--live)', animation: 'pulse 1.4s infinite' } }), t('liveCoverage')),
      live.map(a => e('div', { className: 'live-row', key: a.id, onClick: () => ctx.open(a) },
        e('div', { className: 'thumb' }, e(ArtPlaceholder, { a })),
        e('h4', { dir: 'auto', className: 'atx' }, a.title)))
    ),
    e('div', { className: 'panel', style: { background: 'var(--ink)', color: 'var(--bg)', borderColor: 'var(--ink)' } },
      e('div', { style: { display:'flex', alignItems:'center', gap:9, marginBottom:8 } },
        e(Icon.Bolt, { size: 19 }), e('strong', { style:{fontSize:16,fontWeight:800,letterSpacing:'-.02em'} }, t('swipeMode'))),
      e('p', { style: { fontSize: 13.5, lineHeight: 1.5, opacity: .8, margin: '0 0 14px' } },
        t('swipePromo')),
      e('button', { className: 'btn-coral', style: { width: '100%', justifyContent: 'center' }, onClick: ctx.openSwipe },
        e(Icon.Bolt, { size: 16 }), t('startSwiping'))
    )
  );
}

/* ---------------- READER ---------------- */
function Reader({ a, ctx }) {
  const [prog, setProg] = uS(0);
  const ref = uR(null);
  uE(() => {
    const el = ctx.scrollEl; if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setProg(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
    };
    el.addEventListener('scroll', onScroll); onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, [a.id, ctx.scrollEl]);
  const saved = ctx.saved.has(a.id), liked = ctx.liked.has(a.id);
  const related = ctx.arts.filter(x => x.cat === a.cat && x.id !== a.id).slice(0, 2);
  return e('div', { ref },
    e('div', { className: 'progressbar', style: { width: prog + '%' } }),
    e('div', { className: 'readbar' },
      e('button', { className: 'btn-ghost', onClick: ctx.back }, e(Icon.ArrowL, { size: 17 }), t('back')),
      e('div', { className: 'grow' }),
      e('button', { className: 'iconbtn', onClick: () => ctx.toast(t('listening')), title: 'Listen' }, e(Icon.Listen, { size: 18 })),
      e('button', { className: 'iconbtn' + (liked ? '' : ''), style: liked ? { color: 'var(--coral)' } : {}, onClick: () => ctx.toggleLike(a.id) }, e(liked ? Icon.HeartF : Icon.Heart, { size: 18 })),
      e('button', { className: 'iconbtn', style: saved ? { color: 'var(--coral)' } : {}, onClick: () => ctx.toggleSave(a.id) }, e(saved ? Icon.BookmarkF : Icon.Bookmark, { size: 18 })),
      e('button', { className: 'btn-coral', onClick: () => ctx.share(a) }, e(Icon.Share, { size: 15 }), t('share'))
    ),
    e('div', { className: 'reader fade' },
      e('div', { style: { display: 'flex', gap: 9, alignItems: 'center', marginBottom: 14 } },
        a.live && e('span', { className: 'badge-live' }, e('span', { className: 'pulse' }), t('live')),
        e(Tag, { cat: a.cat }),
        e('span', { style: { fontSize: 13, color: 'var(--muted)', fontWeight: 500 } }, tf('minRead', { n: a.read }))),
      e('h1', { dir: 'auto', className: 'atx' }, a.title),
      e('p', { className: 'lede atx', dir: 'auto' }, a.summary),
      e('div', { className: 'reader-hero' }, e(ArtPlaceholder, { a, big: true })),
      e('div', { className: 'byline' },
        e(Avatar, { name: a.src, size: 42 }),
        e('div', null,
          e('div', { style: { fontWeight: 700, fontSize: 14.5 } }, a.src),
          e('div', { style: { fontSize: 13, color: 'var(--muted)' } }, tf('reportedLine', { t: a.t, v: a.views }))),
        e('div', { className: 'grow' }),
        e('button', { className: 'btn-ghost', onClick: () => ctx.toast(tf('followingSrc', { s: a.src })) }, e(Icon.Plus, { size: 15 }), t('follow'))),
      e('div', { className: 'prose' },
        e('p', { dir: 'auto', className: 'atx' }, a.body[0]),
        e('p', { className: 'pull atx', dir: 'auto' }, '\u201C' + a.summary + '\u201D'),
        e('p', { dir: 'auto', className: 'atx' }, a.body[1]),
        e('h3', null, t('whatNext')),
        e('p', { dir: 'auto', className: 'atx' }, a.body[2]),
        e('p', { dir: 'auto', className: 'atx' }, paraT(a.id.charCodeAt(1) + 4))),
      related.length > 0 && e('div', { style: { marginTop: 36 } },
        e('div', { className: 'section-head' }, e('h2', null, t('related'))),
        e('div', { className: 'feed' }, related.map(r => e(ListCard, { key: r.id, a: r, ctx }))))
    )
  );
}

/* ---------------- SWIPE MODE ---------------- */
function SwipeMode({ ctx }) {
  const deck = ctx.filtered.length ? ctx.filtered : ctx.arts;
  const [i, setI] = uS(0);
  const [drag, setDrag] = uS({ x: 0, y: 0, active: false });
  const start = uR(null);
  const done = i >= deck.length;

  function advance(dir, save) {
    const a = deck[i];
    if (save && a) ctx.toggleSave(a.id, true);
    setDrag({ x: dir * 600, y: 0, active: false });
    setTimeout(() => { setDrag({ x: 0, y: 0, active: false }); setI(v => v + 1); }, 220);
  }
  function onDown(ev) { start.current = { x: ev.clientX, y: ev.clientY }; setDrag(d => ({ ...d, active: true })); ev.currentTarget.setPointerCapture?.(ev.pointerId); }
  function onMove(ev) { if (!start.current) return; setDrag({ x: ev.clientX - start.current.x, y: ev.clientY - start.current.y, active: true }); }
  function onUp() {
    if (!start.current) return;
    const dx = drag.x; start.current = null;
    if (dx > 110) advance(1, true);
    else if (dx < -110) advance(-1, false);
    else setDrag({ x: 0, y: 0, active: false });
  }
  const a = deck[i], next = deck[i + 1];
  const rot = drag.x / 18;
  const saveOp = Math.max(0, Math.min(1, drag.x / 110));
  const skipOp = Math.max(0, Math.min(1, -drag.x / 110));

  return e('div', { className: 'swipe-stage' },
    e('div', { className: 'swipe-top' },
      e('button', { className: 'iconbtn', onClick: ctx.closeSwipe }, e(Icon.Close, { size: 18 })),
      ...deck.slice(0, 12).map((_, k) => e('div', { className: 'seg', key: k },
        e('b', { style: { width: k < i ? '100%' : k === i ? '40%' : '0%' } }))),
      e('div', { style: { fontSize: 13, fontWeight: 700, color: 'var(--muted)', minWidth: 44, textAlign: 'right' } },
        Math.min(i + 1, deck.length) + '/' + deck.length)),
    e('div', { className: 'swipe-area' },
      done ? e('div', { className: 'empty' },
          e('div', { className: 'ico' }, e(Icon.Check, { size: 28 })),
          e('h3', null, t('caughtUp')),
          e('p', null, t('everyBrief')),
          e('button', { className: 'btn-coral', style: { margin: '18px auto 0' }, onClick: () => setI(0) }, t('startOver')))
        : [
          next && e('div', { className: 'swipe-card', key: 'next', style: { transform: 'scale(.94) translateY(14px)', filter: 'brightness(.96)', zIndex: 1 } },
            e('div', { className: 'art' }, e(ArtPlaceholder, { a: next, big: true })),
            e('div', { className: 'sbody' }, e(Tag, { cat: next.cat }), e('h2', { dir: 'auto', className: 'atx' }, next.title))),
          e('div', { className: 'swipe-card', key: a.id, onPointerDown: onDown, onPointerMove: onMove, onPointerUp: onUp, onPointerCancel: onUp,
            style: { zIndex: 2, transform: `translate(${drag.x}px, ${drag.y}px) rotate(${rot}deg)`, transition: drag.active ? 'none' : 'transform .25s var(--ease)' } },
            e('div', { className: 'swipe-stamp stamp-save', style: { opacity: saveOp } }, t('saveStamp')),
            e('div', { className: 'swipe-stamp stamp-skip', style: { opacity: skipOp } }, t('skipStamp')),
            e('div', { className: 'art' },
              a.live && e('span', { className: 'badge-live badge-abs' }, e('span', { className: 'pulse' }), t('live')),
              e(ArtPlaceholder, { a, big: true })),
            e('div', { className: 'sbody' },
              e(Tag, { cat: a.cat }),
              e('h2', { dir: 'auto', className: 'atx' }, a.title),
              e('p', { dir: 'auto', className: 'atx' }, a.summary),
              e('div', { className: 'cmeta', style: { marginTop: 14 } },
                e('span', { className: 'src' }, a.src), e('span', { className: 'dotsep' }), a.t, e('span', { className: 'dotsep' }), tf('minShort', { n: a.read })))
        ]),
    !done && e('div', { className: 'swipe-actions' },
      e('button', { className: 'big skip', onClick: () => advance(-1, false), title: t('skipStamp') }, e(Icon.Close, { size: 24 })),
      e('button', { className: 'big save', onClick: () => advance(1, true), title: t('saveT') }, e(Icon.BookmarkF, { size: 26 })),
      e('button', { className: 'big open', onClick: () => { ctx.closeSwipe(); ctx.open(a); }, title: 'Read' }, e(Icon.Eye, { size: 24 })))
  );
}

/* ---------------- SAVED ---------------- */
function Saved({ ctx }) {
  const list = ctx.arts.filter(a => ctx.saved.has(a.id));
  return e('div', { className: 'fade' },
    e('h1', { className: 'page-title' }, t('saved')),
    e('p', { className: 'page-sub' }, list.length ? tf('savedSub', { n: list.length }) : t('readingList')),
    list.length ? e('div', { className: 'grid2' }, list.map(a => e(TallCard, { key: a.id, a, ctx })))
      : e(EmptyState, { icon: 'Bookmark', title: t('noSavedTitle'), sub: t('noSavedSub') })
  );
}

/* ---------------- PROFILE ---------------- */
function Profile({ ctx }) {
  const interests = ['world', 'ai', 'climate', 'sport', 'biz', 'culture'];
  const [picked, setPicked] = uS(new Set(['world', 'ai', 'climate']));
  function toggle(x){ const n=new Set(picked); n.has(x)?n.delete(x):n.add(x); setPicked(n); }
  const langChips = (cur, set) => e('div', { style: { display: 'flex', gap: 6 } },
    I18N_LANGS.map(l => e('button', { key: l.id, className: 'chip' + (cur === l.id ? ' on' : ''), style: { height: 34, padding: '0 13px' }, onClick: () => set(l.id) }, l.native)));
  return e('div', { className: 'fade', style: { maxWidth: 720, margin: '0 auto' } },
    e('div', { style: { display: 'flex', alignItems: 'center', gap: 18, padding: '8px 0 24px' } },
      e(Avatar, { name: 'Aria K', size: 72 }),
      e('div', null,
        e('div', { style: { fontSize: 24, fontWeight: 800, letterSpacing: '-.02em' } }, 'Aria Khan'),
        e('div', { style: { color: 'var(--muted)', fontSize: 14.5 } }, '@aria · ' + t('readerSince')))),
    e('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 24 } },
      [[t('statSaved'), ctx.saved.size], [t('statLiked'), ctx.liked.size], [t('streak'), 12]].map(([k, v]) =>
        e('div', { key: k, className: 'panel', style: { textAlign: 'center', padding: '18px 10px' } },
          e('div', { style: { fontSize: 28, fontWeight: 800, letterSpacing: '-.03em' } }, v),
          e('div', { style: { fontSize: 12.5, color: 'var(--muted)', fontWeight: 600, marginTop: 2 } }, k)))),
    e('div', { className: 'panel', style: { marginBottom: 16 } },
      e('div', { className: 'panel-h' }, e(Icon.Sparkle, { size: 16 }), t('yourInterests')),
      e('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 9 } },
        interests.map(x => e('button', { key: x, className: 'chip' + (picked.has(x) ? ' on' : ''), onClick: () => toggle(x) },
          picked.has(x) && e(Icon.Check, { size: 14 }), catLabel(x))))),
    e('div', { className: 'panel' },
      e('div', { className: 'panel-h' }, e(Icon.Settings, { size: 16 }), t('preferences')),
      e(PrefRow, { label: t('appearance'), value: ctx.theme === 'dark' ? t('dark') : t('light'),
        control: e('button', { className: 'btn-ghost', onClick: ctx.toggleTheme },
          e(ctx.theme === 'dark' ? Icon.Moon : Icon.Sun, { size: 16 }), ctx.theme === 'dark' ? t('dark') : t('light')) }),
      e(PrefRow, { label: t('appLang'), value: (I18N_LANGS.find(l => l.id === ctx.lang) || {}).native,
        control: langChips(ctx.lang, ctx.setLang) }),
      e(PrefRow, { label: t('newsLang'), value: (I18N_LANGS.find(l => l.id === ctx.newsLang) || {}).native,
        control: langChips(ctx.newsLang, ctx.setNewsLang) }),
      e(PrefRow, { label: t('defaultRegion'), value: countryName(ctx.country.id),
        control: e('div', { className: 'chip on', style: { height: 36 } }, e(Icon.Pin, { size: 14 }), countryName(ctx.country.id)) }),
      e(PrefRow, { label: t('dailyBrief'), value: t('notifOn'), last: true,
        control: e('div', { style: { width: 46, height: 26, borderRadius: 99, background: 'var(--coral)', position: 'relative' } },
          e('div', { style: { position: 'absolute', top: 3, right: 3, width: 20, height: 20, borderRadius: 99, background: '#fff' } })) })
  ));
}
function PrefRow({ label, value, control, last }) {
  return e('div', { style: { display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: last ? 'none' : '1px solid var(--line-2)' } },
    e('div', null, e('div', { style: { fontWeight: 600, fontSize: 14.5 } }, label),
      e('div', { style: { fontSize: 12.5, color: 'var(--muted)' } }, value)),
    e('div', { className: 'grow' }), control);
}

/* ---------------- SEARCH OVERLAY ---------------- */
function SearchOverlay({ ctx }) {
  const [q, setQ] = uS('');
  const inp = uR(null);
  uE(() => { inp.current && inp.current.focus(); }, []);
  const res = q.trim() ? ctx.arts.filter(a =>
    (a.title + ' ' + a.summary + ' ' + a.src + ' ' + catLabel(a.cat)).toLowerCase().includes(q.toLowerCase())
  ).slice(0, 8) : [];
  const suggestions = t('suggestions');
  return e('div', { className: 'search-overlay', onClick: ctx.closeSearch },
    e('div', { className: 'search-panel', onClick: ev => ev.stopPropagation() },
      e('div', { className: 'search-input' },
        e(Icon.Search, { size: 22, style: { color: 'var(--muted)' } }),
        e('input', { ref: inp, value: q, onChange: ev => setQ(ev.target.value), placeholder: t('searchPlaceholder'), dir: 'auto' }),
        e('button', { className: 'iconbtn', style: { width: 34, height: 34 }, onClick: ctx.closeSearch }, e(Icon.Close, { size: 16 }))),
      e('div', { className: 'search-results' },
        !q.trim() ? e('div', { style: { padding: '8px 14px 16px' } },
            e('div', { className: 'eyebrow', style: { marginBottom: 12 } }, t('trendingSearches')),
            e('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 9 } },
              suggestions.map(s => e('button', { key: s, className: 'chip', onClick: () => setQ(s) }, e(Icon.Search, { size: 14 }), s))))
          : res.length ? res.map(a => e('div', { className: 'sresult', key: a.id, onClick: () => { ctx.closeSearch(); ctx.open(a); } },
              e('div', { className: 'thumb' }, e(ArtPlaceholder, { a })),
              e('div', { style: { minWidth: 0 } },
                e('div', { dir: 'auto', className: 'atx', style: { fontWeight: 600, fontSize: 14.5, lineHeight: 1.25, marginBottom: 3, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' } }, a.title),
                e('div', { style: { fontSize: 12.5, color: 'var(--muted)' } }, catLabel(a.cat) + ' · ' + a.src))))
            : e('div', { className: 'empty', style: { padding: '40px 20px' } },
                e('h3', null, tf('noResults', { q })), e('p', null, t('tryDifferent')))
      )
    )
  );
}

function EmptyState({ icon, title, sub }) {
  const Ico = Icon[icon] || Icon.Search;
  return e('div', { className: 'empty' },
    e('div', { className: 'ico' }, e(Ico, { size: 28 })),
    e('h3', null, title), e('p', null, sub));
}

Object.assign(window, { Feed, Rail, Reader, SwipeMode, Saved, Profile, SearchOverlay, EmptyState });
