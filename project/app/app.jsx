/* ============ newsify — main app ============ */
const { useState: S, useEffect: E, useRef: R, useMemo: M } = React;
const c = React.createElement;

function load(k, def) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }

/* -------- language menu (app language + news language) -------- */
function LangMenu({ ctx, close }) {
  const group = (label, cur, set) =>
    c('div', { style: { padding: '6px 0' } },
      c('div', { className: 'eyebrow', style: { marginBottom: 8 } }, label),
      c('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
        I18N_LANGS.map(l =>
          c('button', { key: l.id, className: 'langrow' + (cur === l.id ? ' on' : ''), onClick: () => set(l.id) },
            c('span', { dir: 'auto' }, l.native),
            cur === l.id && c(Icon.Check, { size: 16 })))));
  return c('div', { className: 'langmenu-overlay', onClick: close },
    c('div', { className: 'langmenu', onClick: ev => ev.stopPropagation() },
      group(t('appLang'), ctx.lang, ctx.setLang),
      c('div', { style: { height: 1, background: 'var(--line)', margin: '8px 0' } }),
      group(t('newsLang'), ctx.newsLang, ctx.setNewsLang)));
}

function App() {
  const [theme, setTheme] = S(() => {
    const u = new URLSearchParams(location.search).get('theme');
    if (u === 'light' || u === 'dark') return u;
    return load('nf-theme', null) ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });
  const [lang, setLang] = S(() => load('nf-lang', 'en'));
  const [newsLang, setNewsLang] = S(() => load('nf-newslang', 'en'));
  const [country, setCountry] = S(() => COUNTRIES.find(x => x.id === load('nf-country', 'world')) || COUNTRIES[0]);
  const [cat, setCat] = S('all');
  const [view, setView] = S('home');
  const [article, setArticle] = S(null);
  const [savedSet, setSavedSet] = S(() => new Set(load('nf-saved', [])));
  const [likedSet, setLikedSet] = S(() => new Set(load('nf-liked', [])));
  const [swipe, setSwipe] = S(false);
  const [search, setSearch] = S(false);
  const [langMenu, setLangMenu] = S(false);
  const [toastMsg, setToastMsg] = S('');
  const scrollRef = R(null);
  const toastT = R(null);

  setI18n(lang, newsLang); // make t()/locArticle() current before children render

  E(() => { document.documentElement.setAttribute('data-theme', theme); save('nf-theme', theme); }, [theme]);
  E(() => {
    const rtl = lang === 'ur' || lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-lang', lang);
    save('nf-lang', lang);
  }, [lang]);
  E(() => { document.documentElement.setAttribute('data-newslang', newsLang); save('nf-newslang', newsLang); }, [newsLang]);
  E(() => save('nf-country', country.id), [country]);
  E(() => save('nf-saved', [...savedSet]), [savedSet]);
  E(() => save('nf-liked', [...likedSet]), [likedSet]);
  E(() => { if (scrollRef.current) scrollRef.current.scrollTop = 0; }, [view, article]);

  function toast(msg) {
    setToastMsg(msg); clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToastMsg(''), 2000);
  }
  function toggleSave(id, silent) {
    setSavedSet(s => { const n = new Set(s); if (n.has(id)) { n.delete(id); !silent && toast(t('removedSaved')); } else { n.add(id); toast(t('savedLater')); } return n; });
  }
  function toggleLike(id) {
    setLikedSet(s => { const n = new Set(s); if (n.has(id)) { n.delete(id); } else { n.add(id); toast(t('liked')); } return n; });
  }
  function share() { toast(t('linkCopied')); }
  function open(a) { setArticle(a); setView('reader'); }
  function back() { setView('home'); setArticle(null); }

  // localized articles (news language)
  const arts = M(() => ARTICLES.map(locArticle), [newsLang]);

  const filtered = M(() => arts.filter(a => {
    const okC = country.id === 'world' ? true : a.country.includes(country.id);
    const okCat = cat === 'all' ? true : cat === 'trend' ? a.hot : a.cat === cat;
    return okC && okCat;
  }), [arts, country, cat]);

  const ctx = {
    theme, country, cat, saved: savedSet, liked: likedSet, filtered, arts, scrollEl: scrollRef.current,
    lang, newsLang, setLang, setNewsLang,
    toggleSave, toggleLike, share, open, back, toast,
    toggleTheme: () => setTheme(x => x === 'dark' ? 'light' : 'dark'),
    openSwipe: () => setSwipe(true), closeSwipe: () => setSwipe(false),
    openSearch: () => setSearch(true), closeSearch: () => setSearch(false),
  };

  const navItems = [
    { id: 'home', label: t('home'), ico: 'Home' },
    { id: 'search', label: t('discover'), ico: 'Search' },
    { id: 'swipe', label: t('swipe'), ico: 'Bolt' },
    { id: 'saved', label: t('saved'), ico: 'Bookmark' },
    { id: 'profile', label: t('you'), ico: 'User' },
  ];
  function nav(id) {
    if (id === 'search') return setSearch(true);
    if (id === 'swipe') return setSwipe(true);
    setView(id); setArticle(null);
  }

  // ticker headlines (localized)
  const ticker = arts.filter(a => a.live || a.hot).map(a => a.title);

  return c('div', { className: 'app', style: { height: '100vh', display: 'flex', flexDirection: 'column' } },
    // ---------- TOP BAR ----------
    c('header', { className: 'topbar' },
      c('div', { className: 'shell topbar-in' },
        c('div', { onClick: () => { setView('home'); setArticle(null); }, style: { cursor: 'pointer' } }, c(Logo, null)),
        c('nav', { className: 'only-d', style: { gap: 4, marginInlineStart: 10 } },
          [['home', t('home')], ['saved', t('saved')]].map(([id, l]) =>
            c('button', { key: id, className: 'cat' + (view===id?' on':''), onClick: () => nav(id) }, l))),
        c('div', { className: 'grow' }),
        c('button', { className: 'searchbtn only-d', onClick: () => setSearch(true) },
          c(Icon.Search, { size: 17 }), t('searchNews'), c('kbd', null, '\u2318K')),
        c('button', { className: 'btn-coral only-d', onClick: () => setSwipe(true) }, c(Icon.Bolt, { size: 16 }), t('swipe')),
        c('button', { className: 'iconbtn only-m', onClick: () => setSearch(true) }, c(Icon.Search, { size: 18 })),
        c('button', { className: 'iconbtn', onClick: () => setLangMenu(true), title: t('langT') },
          c(Icon.Globe, { size: 18 })),
        c('button', { className: 'iconbtn', onClick: ctx.toggleTheme, title: t('themeT') },
          c(theme === 'dark' ? Icon.Sun : Icon.Moon, { size: 18 })),
        c('button', { className: 'iconbtn', onClick: () => toast(t('noAlerts')), title: t('notifT') },
          c(Icon.Bell, { size: 18 }), c('span', { className: 'badge' }, '3')),
        c('button', { className: 'only-d', onClick: () => nav('profile'), style: { marginInlineStart: 2 } }, c(Avatar, { name: 'Aria K', size: 38 }))
      )
    ),
    // ---------- TICKER ----------
    view === 'home' && c('div', { className: 'ticker' },
      c('div', { className: 'ticker-in' },
        c('span', { className: 'ticker-tag' }, c('span', { className: 'pulse', style:{width:7,height:7,borderRadius:99,background:'#fff'} }), t('breaking')),
        c('div', { className: 'ticker-track' },
          c('div', { className: 'ticker-move' },
            [...ticker, ...ticker].map((x, i) => c('span', { className: 'ticker-item atx', dir: 'auto', key: i }, c('span',{className:'pip'}), x)))))),
    // ---------- SCROLLER ----------
    c('main', { className: 'scroller noscroll', ref: scrollRef, style: { flex: 1, overflowY: 'auto' } },
      c('div', { className: 'shell' },
        // filter rows (home only)
        view === 'home' && c('div', { className: 'filters' },
          c('div', { className: 'eyebrow' }, c(Icon.Pin, { size: 14 }), t('region') + ' \u00b7 ', c('span',{style:{color:'var(--ink)',marginInlineStart:4}}, countryName(country.id))),
          c('div', { className: 'chiprow noscroll', style: { marginBottom: 14 } },
            COUNTRIES.map(co => c('button', { key: co.id, className: 'chip' + (country.id===co.id?' on':''), onClick: () => setCountry(co) },
              c('span', { className: 'flag' }, co.code), countryShort(co.id)))),
          c('div', { className: 'chiprow noscroll' },
            CATS.map(ct => c('button', { key: ct.id, className: 'cat' + (cat===ct.id?' on':''), onClick: () => setCat(ct.id) }, catLabel(ct.id))))),
        // body
        view === 'home' && c('div', { className: 'layout' }, c(Feed, { ctx }), c(Rail, { ctx })),
        view === 'reader' && article && c(Reader, { a: locArticle(ARTICLES.find(x => x.id === article.id) || article), ctx }),
        view === 'saved' && c('div', { style: { padding: '26px 0 130px', maxWidth: 980, margin: '0 auto' } }, c(Saved, { ctx })),
        view === 'profile' && c('div', { style: { padding: '26px 0 130px' } }, c(Profile, { ctx }))
      )
    ),
    // ---------- BOTTOM NAV (mobile) ----------
    c('nav', { className: 'botnav' },
      navItems.map(n => {
        const active = (n.id === 'home' && view === 'home') || (n.id === 'saved' && view === 'saved') || (n.id === 'profile' && view === 'profile');
        if (n.id === 'swipe') return c('button', { key: n.id, className: 'nav-i nav-swipe', onClick: () => nav(n.id) },
          c('div', { className: 'fab' }, c(Icon.Bolt, { size: 22 })));
        return c('button', { key: n.id, className: 'nav-i' + (active ? ' on' : ''), onClick: () => nav(n.id) },
          c(Icon[n.ico], { size: 22, stroke: active ? 2 : 1.7 }), c('span', null, n.label));
      })
    ),
    // ---------- OVERLAYS ----------
    swipe && c(SwipeMode, { ctx }),
    search && c(SearchOverlay, { ctx }),
    langMenu && c(LangMenu, { ctx, close: () => setLangMenu(false) }),
    c(Toast, { msg: toastMsg })
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(c(App));
