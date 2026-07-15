/* @ds-bundle: {"format":3,"namespace":"LyceumGroupDesignSystem_cb5fc6","components":[],"sourceHashes":{"assets/icons.jsx":"99b251e7f91a","ui_kits/marketing-website/Header.jsx":"d6181bc9e857","ui_kits/marketing-website/Sections.jsx":"a9f1b5daa636","ui_kits/school-portal/Admin.jsx":"b4f179280df1","ui_kits/school-portal/Remarks.jsx":"4efa1fa1bbad","ui_kits/school-portal/Shell.jsx":"92509c6296d4","ui_kits/school-portal/Today.jsx":"83794b0466c6","ui_kits/school-portal/Weekly.jsx":"21d200667b06","ui_kits/school-portal/app.jsx":"28ddd6564ca4","ui_kits/school-portal/data.jsx":"1a6c4653cdfc"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LyceumGroupDesignSystem_cb5fc6 = window.LyceumGroupDesignSystem_cb5fc6 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/icons.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// icons.jsx — line icons, single stroke, consistent visual weight
const I = ({
  d,
  w = 18,
  h = 18,
  s = 1.6,
  fill = "none"
}) => /*#__PURE__*/React.createElement("svg", {
  width: w,
  height: h,
  viewBox: "0 0 24 24",
  fill: fill,
  stroke: "currentColor",
  strokeWidth: s,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, Array.isArray(d) ? d.map((p, i) => /*#__PURE__*/React.createElement("path", {
  key: i,
  d: p
})) : /*#__PURE__*/React.createElement("path", {
  d: d
}));
const Icon = {
  Home: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M3 11.5 12 4l9 7.5", "M5 10v10h14V10", "M10 20v-6h4v6"]
  })),
  Calendar: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M4 6h16v14H4z", "M4 10h16", "M8 4v4", "M16 4v4"]
  })),
  Classes: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M4 7l8-3 8 3-8 3-8-3z", "M8 9v4c0 1 2 2 4 2s4-1 4-2V9", "M20 8v6"]
  })),
  Plan: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M6 3h9l3 3v15H6z", "M9 8h6", "M9 12h6", "M9 16h4"]
  })),
  AI: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M12 3l1.5 3.5L17 8l-3.5 1.5L12 13l-1.5-3.5L7 8l3.5-1.5z", "M18 14l.8 1.8L20.6 17l-1.8.8L18 19.6l-.8-1.8L15.4 17l1.8-.7z", "M6 15l.6 1.4L8 17l-1.4.6L6 19l-.6-1.4L4 17l1.4-.6z"]
  })),
  Inbox: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M3 13l3-8h12l3 8", "M3 13v7h18v-7", "M3 13h5l1.5 3h5L16 13h5"]
  })),
  Users: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M9 11a3 3 0 100-6 3 3 0 000 6z", "M3 20c0-3 3-5 6-5s6 2 6 5", "M16 5a3 3 0 110 6", "M17 14c2 0 4 1.5 4 4"]
  })),
  Chart: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M4 20V8", "M10 20V4", "M16 20v-9", "M22 20H2"]
  })),
  Settings: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M12 15a3 3 0 100-6 3 3 0 000 6z", "M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.08a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.08a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.08a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.08a1.65 1.65 0 00-1.51 1z"]
  })),
  Bell: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8", "M10 21a2 2 0 004 0"]
  })),
  Search: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M11 4a7 7 0 100 14 7 7 0 000-14z", "M21 21l-5-5"]
  })),
  Plus: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M12 5v14", "M5 12h14"]
  })),
  Check: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: "M5 12l4 4 10-10"
  })),
  X: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M6 6l12 12", "M18 6 6 18"]
  })),
  ChevDown: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: "M6 9l6 6 6-6"
  })),
  ChevRight: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: "M9 6l6 6-6 6"
  })),
  ChevLeft: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: "M15 6l-6 6 6 6"
  })),
  Filter: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: "M4 5h16l-6 8v6l-4-2v-4z"
  })),
  Download: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M12 4v12", "M7 11l5 5 5-5", "M5 20h14"]
  })),
  Upload: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M12 20V8", "M7 13l5-5 5 5", "M5 4h14"]
  })),
  Send: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M22 2L11 13", "M22 2l-7 20-4-9-9-4z"]
  })),
  Pencil: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M4 20l4-1 11-11-3-3L5 16l-1 4z", "M14 7l3 3"]
  })),
  Sparkle: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M12 3v6", "M12 15v6", "M3 12h6", "M15 12h6", "M6 6l3 3", "M15 15l3 3", "M18 6l-3 3", "M9 15l-3 3"]
  })),
  Book: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4z", "M20 4h-7a3 3 0 00-3 3v13a2 2 0 012-2h8z"]
  })),
  Clock: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M12 4a8 8 0 100 16 8 8 0 000-16z", "M12 8v4l3 2"]
  })),
  Tag: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M3 12V4h8l10 10-8 8z", "M8 9a1 1 0 100-2 1 1 0 000 2z"]
  })),
  Star: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: "M12 3l2.6 5.5 6 .9-4.3 4.2 1 6L12 17l-5.3 2.6 1-6L3.4 9.4l6-.9z"
  })),
  Layers: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M12 3l9 5-9 5-9-5z", "M3 13l9 5 9-5", "M3 17l9 5 9-5"]
  })),
  Logout: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4", "M16 17l5-5-5-5", "M21 12H9"]
  })),
  Pin: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M12 22v-7", "M8 8h8l-1 7H9z", "M9 8V4h6v4"]
  })),
  Dot: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: "M12 12h.01",
    s: 3
  })),
  Reply: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M9 17l-5-5 5-5", "M4 12h11a5 5 0 015 5v3"]
  })),
  Attach: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: "M21 11l-9 9a5 5 0 01-7-7l9-9a3 3 0 014 4l-9 9a1 1 0 01-2-2l8-8"
  })),
  More: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M5 12h.01", "M12 12h.01", "M19 12h.01"],
    s: 3
  })),
  Flag: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M4 21V4", "M4 4h13l-2 4 2 4H4"]
  })),
  Eye: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z", "M12 9a3 3 0 100 6 3 3 0 000-6z"]
  })),
  Grad: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M2 9l10-4 10 4-10 4z", "M6 11v5c0 1 3 3 6 3s6-2 6-3v-5", "M22 9v6"]
  })),
  Arrow: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M5 12h14", "M13 5l7 7-7 7"]
  })),
  Activity: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: "M3 12h4l3-9 4 18 3-9h4"
  })),
  Globe: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M12 4a8 8 0 100 16 8 8 0 000-16z", "M2.5 12h19", "M12 4a13 13 0 010 16", "M12 4a13 13 0 000 16"]
  })),
  Building: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
    d: ["M4 21V5a1 1 0 011-1h9a1 1 0 011 1v16", "M15 9h4a1 1 0 011 1v11", "M8 8h3", "M8 12h3", "M8 16h3"]
  }))
};
window.Icon = Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-website/Header.jsx
try { (() => {
/* Marketing Website UI Kit — header + hero (Oxford Royal)
   Uses the bespoke Icon set (window.Icon) + oxford-royal.css tokens. */
const {
  useState,
  useEffect,
  useRef
} = React;
function SiteHeader({
  onNav,
  active
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const root = document.querySelector('.kit-scroll');
    if (!root) return;
    const onScroll = () => setScrolled(root.scrollTop > 20);
    root.addEventListener('scroll', onScroll);
    return () => root.removeEventListener('scroll', onScroll);
  }, []);
  const links = ['About Us', 'Admission', 'Programs', 'Branches', 'Newsletter'];
  return /*#__PURE__*/React.createElement("header", {
    className: 'site-header' + (scrolled ? ' scrolled' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "site-header-inner"
  }, /*#__PURE__*/React.createElement("a", {
    className: "brand",
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav('home');
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/lyceum-logo.png",
    alt: "The Lyceum Group"
  })), /*#__PURE__*/React.createElement("nav", {
    className: "main-nav"
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    className: active === l ? 'active' : '',
    onClick: e => {
      e.preventDefault();
      onNav(l);
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "nav-actions"
  }, /*#__PURE__*/React.createElement("a", {
    className: "nav-login",
    href: "#",
    onClick: e => e.preventDefault()
  }, Icon.Logout({
    w: 16,
    h: 16
  }), " Portal"), /*#__PURE__*/React.createElement("button", {
    className: "btn gold",
    onClick: () => onNav('Admission')
  }, "Apply Now"))));
}
const HERO_WORDS = [['imagination', 'grows'], ['imagination', 'runs wild'], ['creativity', 'flows'], ['inspiration', 'magnifies'], ['innovation', 'begins']];
function Hero({
  onNav
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(p => (p + 1) % HERO_WORDS.length), 3200);
    return () => clearInterval(t);
  }, []);
  const [a, b] = HERO_WORDS[i];
  return /*#__PURE__*/React.createElement("section", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-scrim"
  }), /*#__PURE__*/React.createElement("img", {
    className: "hero-crest-bg",
    src: "../../assets/lyceum-crest.png",
    alt: "",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hero-inner"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hero-eyebrow"
  }, "American Lyceum International School \xB7 Est. 1984"), /*#__PURE__*/React.createElement("h1", {
    className: "hero-title"
  }, "Where ", /*#__PURE__*/React.createElement("span", {
    key: a,
    className: "hero-rot gold"
  }, a), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    key: b,
    className: "hero-rot"
  }, b)), /*#__PURE__*/React.createElement("p", {
    className: "hero-sub"
  }, "A global sanctorium for learning \u2014 nurturing the whole child through Whole\xA0Brain\xA0Teaching, STEM & STEAM."), /*#__PURE__*/React.createElement("div", {
    className: "hero-cta"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn gold btn-lg",
    onClick: () => onNav('Admission')
  }, "Become a Lyceonian!"), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost-light btn-lg",
    onClick: () => onNav('Programs')
  }, "Explore Programs ", Icon.Arrow({
    w: 17,
    h: 17
  }))), /*#__PURE__*/React.createElement("div", {
    className: "hero-dots"
  }, HERO_WORDS.map((_, k) => /*#__PURE__*/React.createElement("span", {
    key: k,
    className: 'hero-dot' + (k === i ? ' on' : ''),
    onClick: () => setI(k)
  })))));
}
Object.assign(window, {
  SiteHeader,
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-website/Sections.jsx
try { (() => {
/* Marketing Website UI Kit — body sections (Oxford Royal) */

const PROGRAMS = [{
  t: 'Montessori / KG',
  d: 'EYFS-based, play-led early years that nurture curiosity and creativity.',
  icon: 'Star'
}, {
  t: 'Primary',
  d: 'Interactive lessons and hands-on activities build critical-thinking skills.',
  icon: 'Pencil'
}, {
  t: 'Pre-Secondary',
  d: 'More complex concepts with independent learning and problem-solving.',
  icon: 'Sparkle'
}, {
  t: 'Secondary',
  d: 'A rigorous curriculum and character-building toward Matric & O-Levels.',
  icon: 'Book'
}, {
  t: 'Matriculation',
  d: 'Comprehensive study plans tuned to achieve high board-exam grades.',
  icon: 'Grad'
}, {
  t: 'O-Levels',
  d: 'International-standard program preparing students for straight A*s / As.',
  icon: 'Layers'
}];
function ProgramsSection({
  onNav
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "band"
  }, /*#__PURE__*/React.createElement("div", {
    className: "band-inner"
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow center"
  }, "Montessori \u2192 O-Levels"), /*#__PURE__*/React.createElement("h2", {
    className: "section-title center"
  }, "Our Programs"), /*#__PURE__*/React.createElement("div", {
    className: "program-grid"
  }, PROGRAMS.map((p, i) => /*#__PURE__*/React.createElement("article", {
    className: "program-card",
    key: p.t,
    onClick: () => onNav('Programs')
  }, /*#__PURE__*/React.createElement("div", {
    className: 'program-thumb tone-' + i % 3
  }, Icon[p.icon]({
    w: 30,
    h: 30
  })), /*#__PURE__*/React.createElement("div", {
    className: "program-body"
  }, /*#__PURE__*/React.createElement("h3", null, p.t), /*#__PURE__*/React.createElement("p", null, p.d), /*#__PURE__*/React.createElement("span", {
    className: "read-more"
  }, "Read More ", Icon.ChevRight({
    w: 14,
    h: 14
  }))))))));
}
function WhySection() {
  return /*#__PURE__*/React.createElement("section", {
    className: "band band-tint"
  }, /*#__PURE__*/React.createElement("div", {
    className: "band-inner why-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "why-media"
  }, /*#__PURE__*/React.createElement("div", {
    className: "why-photo"
  }, /*#__PURE__*/React.createElement("span", null, "CAMPUS PHOTO")), /*#__PURE__*/React.createElement("div", {
    className: "why-badge"
  }, /*#__PURE__*/React.createElement("span", {
    className: "why-badge-num"
  }, "40", /*#__PURE__*/React.createElement("span", null, "+")), /*#__PURE__*/React.createElement("span", {
    className: "why-badge-lbl"
  }, "Years of", /*#__PURE__*/React.createElement("br", null), "Excellence"))), /*#__PURE__*/React.createElement("div", {
    className: "why-copy"
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "Why ALIS?"), /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, "Nurturing the ", /*#__PURE__*/React.createElement("em", null, "whole child")), /*#__PURE__*/React.createElement("p", {
    className: "lead"
  }, "Since its inception in 1984, American Lyceum International School has been a beacon of quality education \u2014 earning the trust of parents and students alike."), /*#__PURE__*/React.createElement("ul", {
    className: "why-list"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "why-ic"
  }, Icon.Sparkle({
    w: 18,
    h: 18
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "Whole Brain Teaching"), " engages both hemispheres to boost creativity and critical thinking.")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "why-ic"
  }, Icon.Activity({
    w: 18,
    h: 18
  })), /*#__PURE__*/React.createElement("span", null, "Specialised ", /*#__PURE__*/React.createElement("b", null, "Programming & Robotics"), " for the digital age.")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "why-ic"
  }, Icon.Star({
    w: 18,
    h: 18
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "Emotional & physical development"), " building resilience and empathy."))), /*#__PURE__*/React.createElement("button", {
    className: "btn primary"
  }, "Learn More"))));
}
function StatsBand() {
  const stats = [['10000+', 'Students'], ['2000+', 'Teachers'], ['50+', 'Branches']];
  return /*#__PURE__*/React.createElement("section", {
    className: "stats-band"
  }, /*#__PURE__*/React.createElement("div", {
    className: "band-inner stats-inner"
  }, stats.map(([n, l]) => /*#__PURE__*/React.createElement("div", {
    className: "stat",
    key: l
  }, /*#__PURE__*/React.createElement("p", {
    className: "stat-num"
  }, n), /*#__PURE__*/React.createElement("p", {
    className: "stat-lbl"
  }, l)))));
}
function BranchFinder({
  onNav
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "band"
  }, /*#__PURE__*/React.createElement("div", {
    className: "band-inner branch-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "branch-copy"
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "More options, more opportunities"), /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, "Find your ", /*#__PURE__*/React.createElement("em", null, "nearest"), " branch"), /*#__PURE__*/React.createElement("p", {
    className: "lead"
  }, "With 50+ campuses, there's a Lyceum near you. Search by city to view facilities, fees and admissions."), /*#__PURE__*/React.createElement("div", {
    className: "branch-search"
  }, Icon.Pin({
    w: 18,
    h: 18
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Enter your city\u2026"
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn gold"
  }, "Search")), /*#__PURE__*/React.createElement("button", {
    className: "btn primary",
    onClick: () => onNav('Branches')
  }, "Find your nearest campus")), /*#__PURE__*/React.createElement("div", {
    className: "branch-map"
  }, Icon.Globe({
    w: 46,
    h: 46
  }), /*#__PURE__*/React.createElement("span", null, "Branch map"))));
}
function FranchiseCTA({
  onNav
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "franchise"
  }, /*#__PURE__*/React.createElement("div", {
    className: "band-inner franchise-inner"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow gold-on-navy"
  }, "Let's build a better tomorrow!"), /*#__PURE__*/React.createElement("h2", {
    className: "franchise-title"
  }, "Become a franchise partner")), /*#__PURE__*/React.createElement("button", {
    className: "btn gold btn-lg",
    onClick: () => onNav('Franchise')
  }, "Learn More")));
}
function SiteFooter() {
  const cols = [['Programs', ['Montessori / KG', 'Primary', 'Secondary', 'Pre-Secondary', 'Matriculation', 'O-Levels']], ['Quick Links', ['Our Branches', 'Our Apps', 'Uniform', 'Order Books', 'Newsletter', 'Careers']], ['Policies', ['Privacy Policy', 'Terms & Condition', 'Payment & Refund']]];
  return /*#__PURE__*/React.createElement("footer", {
    className: "site-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "band-inner footer-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer-brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/lyceum-logo.png",
    alt: "The Lyceum Group"
  }), /*#__PURE__*/React.createElement("p", null, "A global sanctorium for learning. Quality education since 1984."), /*#__PURE__*/React.createElement("div", {
    className: "footer-social"
  }, ['F', 'In', 'Li', 'YT'].map(s => /*#__PURE__*/React.createElement("a", {
    key: s,
    href: "#",
    onClick: e => e.preventDefault()
  }, s)))), cols.map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    className: "footer-col",
    key: h
  }, /*#__PURE__*/React.createElement("h4", null, h), items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it,
    href: "#",
    onClick: e => e.preventDefault()
  }, it)))), /*#__PURE__*/React.createElement("div", {
    className: "footer-col"
  }, /*#__PURE__*/React.createElement("h4", null, "Contact Us"), /*#__PURE__*/React.createElement("span", {
    className: "footer-contact"
  }, Icon.Clock({
    w: 13,
    h: 13
  }), " USA +1 (425) 442-4200"), /*#__PURE__*/React.createElement("span", {
    className: "footer-contact"
  }, Icon.Clock({
    w: 13,
    h: 13
  }), " UK +44 778 0000138"), /*#__PURE__*/React.createElement("span", {
    className: "footer-contact"
  }, Icon.Clock({
    w: 13,
    h: 13
  }), " PK +92-311-1786-092"), /*#__PURE__*/React.createElement("span", {
    className: "footer-contact"
  }, Icon.Send({
    w: 13,
    h: 13
  }), " info@americanlyceum.com"))), /*#__PURE__*/React.createElement("div", {
    className: "footer-base"
  }, "\xA9 Copyright The Lyceum Group 2024 \xB7 American Lyceum International School"));
}
Object.assign(window, {
  ProgramsSection,
  WhySection,
  StatsBand,
  BranchFinder,
  FranchiseCTA,
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-website/Sections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/school-portal/Admin.jsx
try { (() => {
/* school-portal kit — SLMS-360 Branch Admin dashboard, redesigned in Oxford Royal */
const {
  useState
} = React;

/* ───────────────────────── Nav ───────────────────────── */
const ADMIN_NAV = [{
  label: "Dashboard",
  icon: "Home"
}, {
  label: "Branch Management",
  icon: "Building",
  caret: true
}, {
  label: "Academic Planning",
  icon: "Layers",
  caret: true,
  open: true,
  children: ["Semester Planning", "Section", "Timetable Setup"]
}, {
  label: "Franchise Management",
  icon: "Globe",
  caret: true
}, {
  label: "Students",
  icon: "Users",
  caret: true
}, {
  label: "Marketing & Complaints",
  icon: "Star",
  caret: true
}, {
  label: "Users",
  icon: "Users",
  caret: true
}, {
  label: "Planner",
  icon: "Plan",
  caret: true
}, {
  label: "Grade Management",
  icon: "Layers",
  caret: true
}, {
  label: "Exam & Scholarship",
  icon: "Book",
  caret: true
}, {
  label: "HR",
  icon: "Users",
  caret: true
}, {
  label: "Accounts",
  icon: "Chart",
  caret: true
}, {
  label: "Evaluation Management",
  icon: "Activity",
  caret: true
}, {
  label: "E-Book Management",
  icon: "Book"
}, {
  label: "Survey Management",
  icon: "Chart",
  caret: true
}, {
  label: "Campus Management",
  icon: "Building"
}, {
  label: "Query Management",
  icon: "Search",
  caret: true
}, {
  label: "SMS",
  icon: "Send",
  caret: true
}, {
  label: "Task Management",
  icon: "Plan",
  caret: true
}, {
  label: "Alumni",
  icon: "Grad",
  caret: true
}, {
  label: "Admin Approval",
  icon: "Check",
  caret: true
}, {
  label: "Maintenance & Configuration",
  icon: "Settings",
  caret: true
}, {
  label: "Certificate",
  icon: "Star"
}];
function AdminSidebar() {
  const [open, setOpen] = useState({
    "Academic Planning": true
  });
  const [active, setActive] = useState("Dashboard");
  return /*#__PURE__*/React.createElement("aside", {
    className: "ad-side"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-brand"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-mark"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/lyceum-crest.png",
    alt: "The Lyceum Group crest"
  })), /*#__PURE__*/React.createElement("div", {
    className: "ad-word"
  }, "The Lyceum Group")), /*#__PURE__*/React.createElement("nav", {
    className: "ad-nav"
  }, ADMIN_NAV.map(it => {
    const isOpen = open[it.label];
    const isActive = active === it.label;
    return /*#__PURE__*/React.createElement("div", {
      key: it.label
    }, /*#__PURE__*/React.createElement("div", {
      className: "ad-item" + (isActive ? " active" : ""),
      onClick: () => {
        setActive(it.label);
        if (it.children) setOpen(o => ({
          ...o,
          [it.label]: !o[it.label]
        }));
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "ad-ic"
    }, Icon[it.icon]({
      w: 19,
      h: 19
    })), /*#__PURE__*/React.createElement("span", {
      className: "ad-label"
    }, it.label), it.caret && /*#__PURE__*/React.createElement("span", {
      className: "ad-caret" + (isOpen ? " up" : "")
    }, Icon.ChevDown({
      w: 15,
      h: 15
    }))), it.children && isOpen && /*#__PURE__*/React.createElement("div", {
      className: "ad-sub"
    }, it.children.map(c => /*#__PURE__*/React.createElement("div", {
      key: c,
      className: "ad-subitem" + (active === c ? " active" : ""),
      onClick: () => setActive(c)
    }, c))));
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-item",
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "ad-ic"
  }, Icon.Logout({
    w: 19,
    h: 19
  })), /*#__PURE__*/React.createElement("span", {
    className: "ad-label"
  }, "Logout"))), /*#__PURE__*/React.createElement("div", {
    className: "ad-foot"
  }, "SLMS-360 V3.0", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", null, "By Brainstormer Technologies L.L.C")));
}

/* ───────────────────────── Topbar / context ───────────────────────── */
function AdminTopbar() {
  return /*#__PURE__*/React.createElement("header", {
    className: "ad-top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-ctx"
  }, /*#__PURE__*/React.createElement("button", {
    className: "ad-chip"
  }, "Pakistan ", Icon.Pencil({
    w: 12,
    h: 12
  })), /*#__PURE__*/React.createElement("span", {
    className: "ad-ctx-name"
  }, "American Lyceum International School"), /*#__PURE__*/React.createElement("button", {
    className: "ad-chip"
  }, "Own Branch ", Icon.Pencil({
    w: 12,
    h: 12
  }))), /*#__PURE__*/React.createElement("div", {
    className: "ad-user"
  }, /*#__PURE__*/React.createElement("div", {
    className: "av sm",
    style: {
      background: "#21458F"
    }
  }, "TQ"), /*#__PURE__*/React.createElement("span", null, "Tahir N. Qadri"), Icon.ChevDown({
    w: 15,
    h: 15
  })));
}
function Toolbar() {
  const [tab, setTab] = useState("shortcuts");
  return /*#__PURE__*/React.createElement("div", {
    className: "ad-toolbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tabs"
  }, /*#__PURE__*/React.createElement("button", {
    className: tab === "shortcuts" ? "on" : "",
    onClick: () => setTab("shortcuts")
  }, "Shortcuts"), /*#__PURE__*/React.createElement("button", {
    className: tab === "statistics" ? "on" : "",
    onClick: () => setTab("statistics")
  }, "Statistics")), /*#__PURE__*/React.createElement("div", {
    className: "ad-filters"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-select"
  }, /*#__PURE__*/React.createElement("span", {
    className: "field-label"
  }, "Month"), /*#__PURE__*/React.createElement("div", {
    className: "ad-select-v"
  }, "May ", Icon.ChevDown({
    w: 14,
    h: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "ad-select"
  }, /*#__PURE__*/React.createElement("span", {
    className: "field-label"
  }, "Year"), /*#__PURE__*/React.createElement("div", {
    className: "ad-select-v"
  }, "2026 ", Icon.ChevDown({
    w: 14,
    h: 14
  }))), /*#__PURE__*/React.createElement("button", {
    className: "btn primary"
  }, Icon.Filter({
    w: 14,
    h: 14
  }), "Filter"), /*#__PURE__*/React.createElement("button", {
    className: "btn",
    style: {
      background: "var(--sage)",
      borderColor: "var(--sage)",
      color: "#fff"
    }
  }, "Reset")));
}

/* ───────────────────────── Primitives ───────────────────────── */
function CardHead({
  icon,
  action
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "ad-cardhead"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-cardicon"
  }, Icon[icon]({
    w: 20,
    h: 20
  })), /*#__PURE__*/React.createElement("button", {
    className: "ad-cardbtn"
  }, action));
}
function Donut({
  pct,
  label,
  color = "var(--clay)"
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "ad-stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-donut",
    style: {
      background: `conic-gradient(${color} ${pct * 3.6}deg, var(--line-soft) 0deg)`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-donut-hole"
  }, /*#__PURE__*/React.createElement("span", null, pct, "%"))), /*#__PURE__*/React.createElement("div", {
    className: "ad-stat-lbl"
  }, label));
}
function Bars({
  items
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "ad-bars"
  }, items.map((b, i) => /*#__PURE__*/React.createElement("div", {
    className: "ad-barcol",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-bartrack"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-barfill",
    style: {
      height: Math.max(b.pct, 6) + "%",
      background: b.color
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "ad-barlbl",
    style: {
      color: b.color
    }
  }, b.label), /*#__PURE__*/React.createElement("div", {
    className: "ad-barval"
  }, b.val))));
}
function Legend({
  items
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "ad-legend"
  }, items.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "ad-leg"
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      background: l.color
    }
  }), l.label)));
}
const TEAL = "var(--sage)",
  SKY = "var(--sky)",
  GOLD = "var(--sun)",
  NAVY = "var(--clay)";

/* ───────────────────────── Cards ───────────────────────── */
function StudentStatusCard() {
  const rows = [["Active Students", "2,424"], ["Left this month", "45"], ["Pending Queries", "932"], ["Freeze Students", "22"]];
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card"
  }, /*#__PURE__*/React.createElement(CardHead, {
    icon: "Classes",
    action: "Student Status"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-rows"
  }, rows.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    className: "ad-row",
    key: k
  }, /*#__PURE__*/React.createElement("span", null, k), /*#__PURE__*/React.createElement("strong", null, v)))));
}
function AdmissionCard() {
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card"
  }, /*#__PURE__*/React.createElement(CardHead, {
    icon: "Users",
    action: "Admission Status"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-split"
  }, /*#__PURE__*/React.createElement(Donut, {
    pct: 31,
    label: "Admission",
    color: NAVY
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-chips"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-countchip"
  }, /*#__PURE__*/React.createElement("span", null, "Left Approved"), /*#__PURE__*/React.createElement("b", {
    className: "ad-badge sage"
  }, "45")), /*#__PURE__*/React.createElement("div", {
    className: "ad-countchip"
  }, /*#__PURE__*/React.createElement("span", null, "Transfer Approved"), /*#__PURE__*/React.createElement("b", {
    className: "ad-badge sky"
  }, "1")), /*#__PURE__*/React.createElement("div", {
    className: "ad-countrow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-mini"
  }, /*#__PURE__*/React.createElement("span", null, "New"), /*#__PURE__*/React.createElement("b", {
    className: "ad-badge gold"
  }, "31")), /*#__PURE__*/React.createElement("div", {
    className: "ad-mini"
  }, /*#__PURE__*/React.createElement("span", null, "Left"), /*#__PURE__*/React.createElement("b", {
    className: "ad-badge rose"
  }, "41")), /*#__PURE__*/React.createElement("div", {
    className: "ad-mini"
  }, /*#__PURE__*/React.createElement("span", null, "Freeze"), /*#__PURE__*/React.createElement("b", {
    className: "ad-badge navy"
  }, "22"))))));
}
function FeeCard() {
  const figs = [["Posted", "41,726,149"], ["Fee Correction", "4,086,723"], ["Outstanding", "11,649,447"], ["Paid", "25,989,979"], ["Last Month O/S", "4,188,895"]];
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card"
  }, /*#__PURE__*/React.createElement(CardHead, {
    icon: "Chart",
    action: "Fee Status"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-split"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Donut, {
    pct: 28,
    label: "Outstanding",
    color: SKY
  })), /*#__PURE__*/React.createElement("div", {
    className: "ad-figs"
  }, figs.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    className: "ad-fig",
    key: k
  }, /*#__PURE__*/React.createElement("span", null, k), /*#__PURE__*/React.createElement("b", null, v))))), /*#__PURE__*/React.createElement(Bars, {
    items: [{
      label: "Paid",
      val: "62%",
      pct: 62,
      color: TEAL
    }, {
      label: "O/S",
      val: "28%",
      pct: 28,
      color: SKY
    }]
  }), /*#__PURE__*/React.createElement(Legend, {
    items: [{
      label: "Paid",
      color: TEAL
    }, {
      label: "Outstanding",
      color: SKY
    }]
  }));
}
function ComplaintCard() {
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card"
  }, /*#__PURE__*/React.createElement(CardHead, {
    icon: "Inbox",
    action: "Complaint Status"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-split"
  }, /*#__PURE__*/React.createElement(Donut, {
    pct: 30,
    label: "Pending Complaint",
    color: GOLD
  }), /*#__PURE__*/React.createElement(Bars, {
    items: [{
      label: "Resolved",
      val: "7",
      pct: 70,
      color: TEAL
    }, {
      label: "Pending",
      val: "3",
      pct: 30,
      color: SKY
    }]
  })), /*#__PURE__*/React.createElement(Legend, {
    items: [{
      label: "Resolved",
      color: TEAL
    }, {
      label: "Pending",
      color: SKY
    }]
  }));
}
function StaffAttendanceCard() {
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card"
  }, /*#__PURE__*/React.createElement(CardHead, {
    icon: "Users",
    action: "Staff Attendance"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-split"
  }, /*#__PURE__*/React.createElement(Donut, {
    pct: 0,
    label: "Present",
    color: TEAL
  }), /*#__PURE__*/React.createElement(Bars, {
    items: [{
      label: "P",
      val: "0",
      pct: 0,
      color: TEAL
    }, {
      label: "A",
      val: "0",
      pct: 0,
      color: SKY
    }, {
      label: "L",
      val: "0",
      pct: 0,
      color: "#F08C3A"
    }, {
      label: "NM",
      val: "295",
      pct: 100,
      color: "#5C6A8C"
    }]
  })), /*#__PURE__*/React.createElement(Legend, {
    items: [{
      label: "Present",
      color: TEAL
    }, {
      label: "Absent",
      color: SKY
    }, {
      label: "Late",
      color: "#F08C3A"
    }, {
      label: "Leave",
      color: GOLD
    }, {
      label: "Holiday",
      color: "#9D4EDD"
    }, {
      label: "Early Off",
      color: "#7FD8CF"
    }, {
      label: "Not Marked",
      color: "#5C6A8C"
    }]
  }));
}
function StudentAttendanceCard() {
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card"
  }, /*#__PURE__*/React.createElement(CardHead, {
    icon: "Classes",
    action: "Student Attendance"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-split"
  }, /*#__PURE__*/React.createElement(Donut, {
    pct: 0,
    label: "Present",
    color: TEAL
  }), /*#__PURE__*/React.createElement(Bars, {
    items: [{
      label: "P",
      val: "0%",
      pct: 0,
      color: TEAL
    }, {
      label: "A",
      val: "0%",
      pct: 0,
      color: SKY
    }, {
      label: "CA",
      val: "0%",
      pct: 0,
      color: "#F08C3A"
    }]
  })), /*#__PURE__*/React.createElement(Legend, {
    items: [{
      label: "Present",
      color: TEAL
    }, {
      label: "Absent",
      color: SKY
    }, {
      label: "Regular Absent",
      color: "#F08C3A"
    }]
  }));
}
function MaintenanceCard() {
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card"
  }, /*#__PURE__*/React.createElement(CardHead, {
    icon: "Settings",
    action: "Maintenance"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-split"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-bignum"
  }, "9"), /*#__PURE__*/React.createElement("div", {
    className: "ad-stat-lbl"
  }, "Total \xB7 0 done")), /*#__PURE__*/React.createElement(Bars, {
    items: [{
      label: "Done",
      val: "0%",
      pct: 0,
      color: TEAL
    }, {
      label: "Pending",
      val: "100%",
      pct: 100,
      color: SKY
    }]
  })), /*#__PURE__*/React.createElement(Legend, {
    items: [{
      label: "Resolved",
      color: TEAL
    }, {
      label: "Pending",
      color: SKY
    }]
  }));
}
function PendingMaintenanceCard() {
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card"
  }, /*#__PURE__*/React.createElement(CardHead, {
    icon: "Settings",
    action: "Maintenance"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-split"
  }, /*#__PURE__*/React.createElement(Donut, {
    pct: 100,
    label: "Pending",
    color: GOLD
  }), /*#__PURE__*/React.createElement(Bars, {
    items: [{
      label: "Done",
      val: "0%",
      pct: 0,
      color: TEAL
    }, {
      label: "Pending",
      val: "100%",
      pct: 100,
      color: SKY
    }]
  })), /*#__PURE__*/React.createElement(Legend, {
    items: [{
      label: "Done",
      color: TEAL
    }, {
      label: "Pending",
      color: SKY
    }]
  }));
}
function AccountsCard() {
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card"
  }, /*#__PURE__*/React.createElement(CardHead, {
    icon: "Chart",
    action: "Accounts"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-split"
  }, /*#__PURE__*/React.createElement(Donut, {
    pct: 72,
    label: "Paid",
    color: TEAL
  }), /*#__PURE__*/React.createElement(Bars, {
    items: [{
      label: "Paid",
      val: "72%",
      pct: 72,
      color: TEAL
    }, {
      label: "O/S",
      val: "28%",
      pct: 28,
      color: SKY
    }]
  })), /*#__PURE__*/React.createElement(Legend, {
    items: [{
      label: "Paid",
      color: TEAL
    }, {
      label: "Outstanding",
      color: SKY
    }]
  }));
}
function SalaryCard() {
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card"
  }, /*#__PURE__*/React.createElement(CardHead, {
    icon: "Chart",
    action: "Salary"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ad-split"
  }, /*#__PURE__*/React.createElement(Donut, {
    pct: 66,
    label: "Paid",
    color: TEAL
  }), /*#__PURE__*/React.createElement(Bars, {
    items: [{
      label: "Paid",
      val: "66%",
      pct: 66,
      color: TEAL
    }, {
      label: "Unpaid",
      val: "34%",
      pct: 34,
      color: SKY
    }]
  })), /*#__PURE__*/React.createElement(Legend, {
    items: [{
      label: "Paid",
      color: TEAL
    }, {
      label: "Unpaid",
      color: SKY
    }]
  }));
}

/* ───────────────────────── Right rail ───────────────────────── */
function WorkPanel() {
  const work = [["Left Request", 45], ["Complaints", 10], ["Transfer Request", 0], ["Total Work", "1029"], ["Queries", 932], ["Initial Admission", 41], ["Rejected Cards", 1], ["Pending Work", 974]];
  const hr = [["Pending Leaves", "3896"], ["Object Request", 557]];
  return /*#__PURE__*/React.createElement("div", {
    className: "card ad-card ad-rail"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "ad-rail-title"
  }, "Work Panel"), /*#__PURE__*/React.createElement("div", {
    className: "ad-rail-list"
  }, work.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    className: "ad-rail-row",
    key: k
  }, /*#__PURE__*/React.createElement("span", {
    className: "ad-rail-count"
  }, v), /*#__PURE__*/React.createElement("span", {
    className: "ad-rail-lbl"
  }, k)))), /*#__PURE__*/React.createElement("div", {
    className: "divider"
  }), /*#__PURE__*/React.createElement("h3", {
    className: "ad-rail-title"
  }, "HR Management"), /*#__PURE__*/React.createElement("div", {
    className: "ad-rail-list"
  }, hr.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    className: "ad-rail-row",
    key: k
  }, /*#__PURE__*/React.createElement("span", {
    className: "ad-rail-count gold"
  }, v), /*#__PURE__*/React.createElement("span", {
    className: "ad-rail-lbl"
  }, k)))), /*#__PURE__*/React.createElement("button", {
    className: "btn primary",
    style: {
      width: "100%",
      marginTop: 14,
      justifyContent: "center"
    }
  }, Icon.Calendar({
    w: 14,
    h: 14
  }), "Event"), /*#__PURE__*/React.createElement(MiniCalendar, null));
}
function MiniCalendar() {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  // May 2026 starts on Friday (1 = Fri). Build offset.
  const startOffset = 5; // Sun=0 … Fri=5
  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= 31; d++) cells.push(d);
  return /*#__PURE__*/React.createElement("div", {
    className: "ad-cal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-cal-head"
  }, /*#__PURE__*/React.createElement("button", {
    className: "ad-cal-nav"
  }, Icon.ChevLeft({
    w: 14,
    h: 14
  })), /*#__PURE__*/React.createElement("span", null, "May"), /*#__PURE__*/React.createElement("button", {
    className: "ad-cal-nav"
  }, Icon.ChevRight({
    w: 14,
    h: 14
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "ad-cal-nav"
  }, Icon.ChevLeft({
    w: 14,
    h: 14
  })), /*#__PURE__*/React.createElement("span", null, "2026"), /*#__PURE__*/React.createElement("button", {
    className: "ad-cal-nav"
  }, Icon.ChevRight({
    w: 14,
    h: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "ad-cal-grid"
  }, days.map(d => /*#__PURE__*/React.createElement("span", {
    key: d,
    className: "ad-cal-dow"
  }, d)), cells.map((d, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "ad-cal-day" + (d === 30 ? " on" : "") + (d === null ? " empty" : "")
  }, d))), /*#__PURE__*/React.createElement("div", {
    className: "ad-cal-date"
  }, "Date: 29/05/2026"));
}

/* ───────────────────────── App ───────────────────────── */
function AdminApp() {
  return /*#__PURE__*/React.createElement("div", {
    className: "ad-shell"
  }, /*#__PURE__*/React.createElement(AdminSidebar, null), /*#__PURE__*/React.createElement("div", {
    className: "ad-mainwrap"
  }, /*#__PURE__*/React.createElement(AdminTopbar, null), /*#__PURE__*/React.createElement("main", {
    className: "ad-main"
  }, /*#__PURE__*/React.createElement(Toolbar, null), /*#__PURE__*/React.createElement("div", {
    className: "ad-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ad-cards"
  }, /*#__PURE__*/React.createElement(StudentStatusCard, null), /*#__PURE__*/React.createElement(AdmissionCard, null), /*#__PURE__*/React.createElement(FeeCard, null), /*#__PURE__*/React.createElement(ComplaintCard, null), /*#__PURE__*/React.createElement(StaffAttendanceCard, null), /*#__PURE__*/React.createElement(StudentAttendanceCard, null), /*#__PURE__*/React.createElement(MaintenanceCard, null), /*#__PURE__*/React.createElement(PendingMaintenanceCard, null), /*#__PURE__*/React.createElement(AccountsCard, null), /*#__PURE__*/React.createElement(SalaryCard, null)), /*#__PURE__*/React.createElement(WorkPanel, null)))), /*#__PURE__*/React.createElement("button", {
    className: "ad-fab"
  }, Icon.AI({
    w: 22,
    h: 22
  })));
}
ReactDOM.createRoot(document.getElementById("app")).render(/*#__PURE__*/React.createElement(AdminApp, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/school-portal/Admin.jsx", error: String((e && e.message) || e) }); }

// ui_kits/school-portal/Remarks.jsx
try { (() => {
/* school-portal kit — Remarks (TRO ↔ Teacher threads) */

function RemarksPage() {
  const [filter, setFilter] = useState("all");
  const list = REMARKS.filter(r => filter === "all" ? true : r.status === filter);
  return /*#__PURE__*/React.createElement("div", {
    className: "grid",
    style: {
      gap: 16,
      maxWidth: 920
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      fontSize: 13,
      marginBottom: 4
    }
  }, "From your coordinator"), /*#__PURE__*/React.createElement("h1", {
    className: "display",
    style: {
      fontSize: 32
    }
  }, "Remarks"), /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      fontSize: 13,
      marginTop: 6
    }
  }, REMARKS.filter(r => r.status === "open").length, " open \xB7 ", REMARKS.filter(r => r.status === "resolved").length, " resolved")), /*#__PURE__*/React.createElement("div", {
    className: "tabs"
  }, ["all", "open", "resolved"].map(f => /*#__PURE__*/React.createElement("button", {
    key: f,
    className: filter === f ? "on" : "",
    onClick: () => setFilter(f),
    style: {
      textTransform: "capitalize"
    }
  }, f)))), list.map(r => /*#__PURE__*/React.createElement(RemarkThread, {
    key: r.id,
    r: r
  })));
}
function RemarkThread({
  r
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "av",
    style: {
      background: r.from.color
    }
  }, r.from.initials), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontSize: 13.5
    }
  }, r.from.name), /*#__PURE__*/React.createElement("span", {
    className: "muted",
    style: {
      fontSize: 12
    }
  }, r.from.role)), /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      fontSize: 12,
      marginTop: 2
    }
  }, r.plan))), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "muted",
    style: {
      fontSize: 11.5
    }
  }, r.when), r.status === "open" ? /*#__PURE__*/React.createElement("span", {
    className: "pill clay"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pdot"
  }), "Open") : /*#__PURE__*/React.createElement("span", {
    className: "pill sage"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pdot"
  }), "Resolved"))), /*#__PURE__*/React.createElement("div", {
    className: "card-b"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pill line",
    style: {
      marginBottom: 10
    }
  }, Icon.Pin({
    w: 11,
    h: 11
  }), " on \"", r.target, "\""), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: "var(--ink-2)",
      lineHeight: 1.6,
      marginTop: 4
    }
  }, r.body), r.replies.map((rep, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      gap: 12,
      marginTop: 16,
      paddingTop: 16,
      borderTop: "1px solid var(--line-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "av sm",
    style: {
      background: rep.from.color
    }
  }, rep.from.initials), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontSize: 12.5
    }
  }, rep.from.name), /*#__PURE__*/React.createElement("span", {
    className: "pill clay",
    style: {
      fontSize: 10
    }
  }, rep.from.role), /*#__PURE__*/React.createElement("span", {
    className: "muted",
    style: {
      fontSize: 11.5
    }
  }, "\xB7 ", rep.when)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--ink)",
      lineHeight: 1.55,
      marginTop: 5
    }
  }, rep.body)))), r.status === "open" && /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 8,
      marginTop: 16,
      paddingTop: 16,
      borderTop: "1px solid var(--line-soft)"
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "input",
    placeholder: "Reply to your coordinator\u2026",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn sm clay"
  }, Icon.Reply({
    w: 13,
    h: 13
  }), "Reply"), /*#__PURE__*/React.createElement("button", {
    className: "btn sm"
  }, Icon.Check({
    w: 13,
    h: 13
  }), "Resolve"))));
}
Object.assign(window, {
  RemarksPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/school-portal/Remarks.jsx", error: String((e && e.message) || e) }); }

// ui_kits/school-portal/Shell.jsx
try { (() => {
/* school-portal kit — sidebar + topbar shell */
const {
  useState,
  useRef,
  useEffect
} = React;
function TodayChip() {
  const periods = DAILY_PERIODS.filter(p => p.subject !== "break");
  const planned = periods.filter(p => p.planned).length;
  const total = periods.length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "4px 4px 8px",
      padding: "12px 14px",
      borderRadius: 14,
      background: "linear-gradient(135deg, rgba(242,178,51,.18), rgba(45,179,166,.16))",
      border: "1px solid rgba(255,255,255,.08)",
      color: "#F1F5FC"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-serif)",
      fontSize: 22,
      letterSpacing: "-.01em",
      lineHeight: 1
    }
  }, "Wed \xB7 ", TODAY.dayNum), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "#A9BBDB",
      letterSpacing: ".08em",
      marginTop: 5,
      textTransform: "uppercase",
      fontWeight: 600
    }
  }, TODAY.date, " \xB7 Wk ", TODAY.weekNum), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontSize: 11.5,
      color: "#C7D4E8"
    }
  }, planned, " of ", total, " periods planned"), /*#__PURE__*/React.createElement("div", {
    className: "bar",
    style: {
      marginTop: 6,
      background: "rgba(255,255,255,.1)"
    }
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: planned / total * 100 + "%",
      background: "linear-gradient(90deg,#F2B233,#F7DA93)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between",
      marginTop: 9,
      fontSize: 10,
      color: "#A9BBDB",
      letterSpacing: ".06em",
      textTransform: "uppercase",
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", null, "1 reflection due"), /*#__PURE__*/React.createElement("span", null, "by 16:00")));
}
function Sidebar({
  page,
  onPage
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "sidebar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sb-brand"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sb-mark"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/lyceum-crest.png",
    alt: "The Lyceum Group crest"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "sb-name"
  }, "PlanIt"), /*#__PURE__*/React.createElement("div", {
    className: "sb-sub"
  }, "The Lyceum Group"))), /*#__PURE__*/React.createElement(TodayChip, null), /*#__PURE__*/React.createElement("div", {
    className: "sb-sect"
  }, "Workspace"), NAV.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.key,
    className: "sb-item " + (page === it.key ? "active" : ""),
    onClick: () => onPage(it.key)
  }, /*#__PURE__*/React.createElement("span", {
    className: "sb-ic"
  }, Icon[it.icon] && Icon[it.icon]({})), it.label, it.badge != null && (typeof it.badge === "number" ? /*#__PURE__*/React.createElement("span", {
    className: "sb-badge"
  }, it.badge) : /*#__PURE__*/React.createElement("span", {
    className: "sb-badge",
    style: {
      background: "linear-gradient(135deg,#F2B233,#F7DA93)",
      color: "#16306A"
    }
  }, it.badge)))), /*#__PURE__*/React.createElement("div", {
    className: "sb-spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "sb-sect"
  }, "Account"), /*#__PURE__*/React.createElement("div", {
    className: "sb-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sb-ic"
  }, Icon.Settings({})), "Settings"), /*#__PURE__*/React.createElement("div", {
    className: "sb-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sb-ic"
  }, Icon.Logout({})), "Sign out"), /*#__PURE__*/React.createElement("div", {
    className: "sb-foot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "av",
    style: {
      background: TEACHER.color
    }
  }, TEACHER.initials), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("strong", null, TEACHER.name), /*#__PURE__*/React.createElement("small", null, TEACHER.sub))));
}
function Topbar({
  crumbs
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "topbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tb-l"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tb-crumb"
  }, crumbs.map((c, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    className: "muted"
  }, Icon.ChevRight({
    w: 14,
    h: 14
  })), i === crumbs.length - 1 ? /*#__PURE__*/React.createElement("b", null, c) : /*#__PURE__*/React.createElement("span", null, c))))), /*#__PURE__*/React.createElement("div", {
    className: "tb-r"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tb-search"
  }, Icon.Search({
    w: 14,
    h: 14
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search plans, classes, teachers\u2026"
  }), /*#__PURE__*/React.createElement("span", {
    className: "kbd"
  }, "\u2318K")), /*#__PURE__*/React.createElement("button", {
    className: "tb-iconbtn",
    title: "Notifications"
  }, Icon.Bell({}), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  })), /*#__PURE__*/React.createElement("div", {
    className: "tb-role"
  }, /*#__PURE__*/React.createElement("div", {
    className: "av",
    style: {
      background: TEACHER.color,
      width: 26,
      height: 26,
      fontSize: 10.5
    }
  }, TEACHER.initials), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      lineHeight: 1.1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 600,
      color: "var(--ink)"
    }
  }, TEACHER.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: "var(--mute)",
      marginTop: 2
    }
  }, TEACHER.sub)), /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, "Teacher"), Icon.ChevDown({
    w: 14,
    h: 14
  }))));
}
Object.assign(window, {
  Sidebar,
  Topbar,
  TodayChip
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/school-portal/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/school-portal/Today.jsx
try { (() => {
/* school-portal kit — Teacher "Today" dashboard */

function TeacherDashboard({
  go
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "grid",
    style: {
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      fontSize: 13,
      marginBottom: 4
    }
  }, "Good morning, Saira"), /*#__PURE__*/React.createElement("h1", {
    className: "display",
    style: {
      fontSize: 34
    }
  }, TODAY.dayName, ", ", TODAY.date), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      marginTop: 10,
      gap: 14,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pill sage"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pdot"
  }), "Wk ", TODAY.weekNum, " of May \xB7 on track"), /*#__PURE__*/React.createElement("span", {
    className: "muted",
    style: {
      fontSize: 12.5
    }
  }, "5 of 8 periods planned \xB7 3 reflections still to add"))), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: () => go("guidance")
  }, Icon.AI({
    w: 14,
    h: 14
  }), "Ask for guidance"), /*#__PURE__*/React.createElement("button", {
    className: "btn clay",
    onClick: () => go("daily")
  }, Icon.Plan({
    w: 14,
    h: 14
  }), "Open planner"))), /*#__PURE__*/React.createElement("div", {
    className: "grid",
    style: {
      gridTemplateColumns: "1.6fr 1fr",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(UpNextCard, {
    go: go
  }), /*#__PURE__*/React.createElement(ReflectionsCard, {
    go: go
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid",
    style: {
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    tone: "clay",
    label: "Plans pending TRO review",
    value: "3",
    foot: "Math \xB7 Eng \xB7 Science",
    icon: "Inbox"
  }), /*#__PURE__*/React.createElement(StatCard, {
    tone: "sage",
    label: "Approved this week",
    value: "8",
    foot: "2 with kind notes",
    icon: "Check"
  }), /*#__PURE__*/React.createElement(StatCard, {
    tone: "sun",
    label: "Reflections logged",
    value: "11/14",
    foot: "3 due before 16:00",
    icon: "Book",
    bar: 11 / 14 * 100
  })), /*#__PURE__*/React.createElement(TodayTimeline, {
    go: go
  }));
}
function StatCard({
  tone = "clay",
  label,
  value,
  foot,
  icon,
  bar
}) {
  const cls = {
    clay: "sub-mat",
    sage: "sub-sci",
    sun: "sub-soc"
  }[tone];
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      fontSize: 12,
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: ".06em"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "display",
    style: {
      fontSize: 34,
      lineHeight: 1.05,
      marginTop: 6,
      letterSpacing: "-.02em"
    }
  }, value)), /*#__PURE__*/React.createElement("div", {
    className: "av lg " + cls,
    style: {
      background: "var(--sct)",
      color: "var(--sc)"
    }
  }, Icon[icon]({
    w: 20,
    h: 20
  }))), bar != null && /*#__PURE__*/React.createElement("div", {
    className: "bar",
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: bar + "%",
      background: tone === "sun" ? "var(--sun)" : "var(--sage)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      fontSize: 12,
      marginTop: bar != null ? 10 : 14
    }
  }, foot));
}
const Mini = ({
  label,
  value,
  tone
}) => /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "muted",
  style: {
    fontSize: 10.5,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: ".08em"
  }
}, label), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 18,
    fontWeight: 700,
    marginTop: 2,
    color: tone === "sage" ? "var(--ok)" : "var(--ink)"
  }
}, value));
function UpNextCard({
  go
}) {
  const next = DAILY_PERIODS[1];
  const sub = subjectOf(next.subject);
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-grad",
    style: {
      padding: "22px 22px 18px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pill",
    style: {
      background: "rgba(255,255,255,.7)",
      color: "var(--ink-2)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pdot",
    style: {
      background: "var(--clay)"
    }
  }), "Up next \xB7 08:40"), /*#__PURE__*/React.createElement("span", {
    className: "muted",
    style: {
      fontSize: 12
    }
  }, "Grade 3A \xB7 R-204")), /*#__PURE__*/React.createElement("h2", {
    className: "display",
    style: {
      fontSize: 26,
      marginTop: 14,
      lineHeight: 1.15
    }
  }, next.topic), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      marginTop: 10,
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pill " + sub.tone,
    style: {
      background: "var(--sct)",
      color: "var(--sc)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pdot"
  }), sub.name), /*#__PURE__*/React.createElement("span", {
    className: "pill line"
  }, next.standard))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 22px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Mini, {
    label: "Objectives",
    value: String(next.objectives.length)
  }), /*#__PURE__*/React.createElement(Mini, {
    label: "Activities",
    value: String(next.activities.length)
  }), /*#__PURE__*/React.createElement(Mini, {
    label: "Homework",
    value: "\u2713",
    tone: "sage"
  })), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn sm"
  }, Icon.Eye({
    w: 13,
    h: 13
  }), "Preview"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: () => go("daily")
  }, Icon.Pencil({
    w: 13,
    h: 13
  }), "Open in app"))));
}
function ReflectionsCard({
  go
}) {
  const due = DAILY_PERIODS.map((p, i) => ({
    p,
    i
  })).filter(({
    p,
    i
  }) => p.planned && p.subject !== "break" && i < 4 && !TODAY_REFLECTIONS.logged[i]);
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("h3", null, "Reflections due"), /*#__PURE__*/React.createElement("span", {
    className: "pill " + (due.length ? "sun" : "sage")
  }, due.length, " open")), /*#__PURE__*/React.createElement("p", {
    className: "muted",
    style: {
      fontSize: 12.5,
      marginTop: 6,
      lineHeight: 1.55
    }
  }, "Add a quick reflection right after each class \u2014 what worked, who struggled, next step."), /*#__PURE__*/React.createElement("div", {
    className: "grid",
    style: {
      gap: 8,
      marginTop: 12
    }
  }, due.map(({
    p,
    i
  }) => {
    const s = subjectOf(p.subject);
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: subClass(p.subject),
      style: {
        display: "flex",
        gap: 10,
        padding: "10px 12px",
        alignItems: "center",
        background: "var(--sun-tint)",
        borderRadius: 10,
        border: "1px solid var(--sun-soft)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "mono muted",
      style: {
        fontSize: 11,
        minWidth: 22
      }
    }, "P", p.p), /*#__PURE__*/React.createElement("span", {
      className: "pill",
      style: {
        background: "var(--sct)",
        color: "var(--sc)"
      }
    }, s.short), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontSize: 12.5,
        fontWeight: 500
      }
    }, p.topic), /*#__PURE__*/React.createElement("button", {
      className: "btn sm clay",
      style: {
        padding: "4px 10px",
        fontSize: 11
      }
    }, Icon.Plus({
      w: 11,
      h: 11
    }), "Add"));
  })), /*#__PURE__*/React.createElement("button", {
    className: "btn sm ghost",
    onClick: () => go("reflection"),
    style: {
      marginTop: 12,
      padding: "4px 0",
      width: "100%",
      justifyContent: "center"
    }
  }, "See all reflections", Icon.ChevRight({
    w: 13,
    h: 13
  })));
}
function TodayTimeline({
  go
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h3", null, "Today's periods"), /*#__PURE__*/React.createElement("span", {
    className: "muted",
    style: {
      fontSize: 12
    }
  }, "Auto-aligned to AMG Wk 3 plan")), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn sm"
  }, Icon.ChevLeft({
    w: 13,
    h: 13
  }), "Yesterday"), /*#__PURE__*/React.createElement("button", {
    className: "btn sm"
  }, "Tomorrow", Icon.ChevRight({
    w: 13,
    h: 13
  })))), /*#__PURE__*/React.createElement("div", null, DAILY_PERIODS.map((p, i) => {
    if (p.subject === "break") {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          display: "grid",
          gridTemplateColumns: "120px 1fr",
          padding: "10px 20px",
          borderTop: "1px dashed var(--line-soft)"
        }
      }, /*#__PURE__*/React.createElement("div", {
        className: "mono muted",
        style: {
          fontSize: 11.5
        }
      }, p.time), /*#__PURE__*/React.createElement("span", {
        className: "muted",
        style: {
          fontSize: 12.5,
          fontStyle: "italic"
        }
      }, p.topic));
    }
    const sub = subjectOf(p.subject);
    const reflectionLogged = !!TODAY_REFLECTIONS.logged[i];
    const reflectionMissing = p.planned && !reflectionLogged && i < 4;
    const upNext = p.planned && i === 4;
    const rowBg = reflectionLogged ? "var(--sage-tint)" : reflectionMissing ? "var(--sun-tint)" : upNext ? "var(--clay-tint)" : "transparent";
    const rowAccent = reflectionLogged ? "var(--sage)" : reflectionMissing ? "var(--sun)" : upNext ? "var(--clay)" : "transparent";
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: subClass(p.subject),
      style: {
        display: "grid",
        gridTemplateColumns: "4px 120px 1fr",
        padding: "14px 20px 14px 16px",
        borderTop: "1px solid var(--line-soft)",
        alignItems: "center",
        background: rowBg,
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        alignSelf: "stretch",
        borderRadius: 3,
        background: rowAccent,
        minHeight: 36
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "mono muted",
      style: {
        fontSize: 11
      }
    }, "P", p.p), /*#__PURE__*/React.createElement("div", {
      className: "mono",
      style: {
        fontSize: 11.5,
        marginTop: 2,
        color: "var(--ink-2)"
      }
    }, p.time)), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        justifyContent: "space-between",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        gap: 8,
        marginBottom: 4,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "pill",
      style: {
        background: "var(--sct)",
        color: "var(--sc)"
      }
    }, sub.short), !p.planned && /*#__PURE__*/React.createElement("span", {
      className: "pill line"
    }, "Empty"), reflectionLogged && /*#__PURE__*/React.createElement("span", {
      className: "pill sage"
    }, /*#__PURE__*/React.createElement("span", {
      className: "pdot"
    }), "Reflection \xB7 ", TODAY_REFLECTIONS.logged[i].mood, " ", TODAY_REFLECTIONS.logged[i].when), reflectionMissing && /*#__PURE__*/React.createElement("span", {
      className: "pill sun"
    }, /*#__PURE__*/React.createElement("span", {
      className: "pdot"
    }), "Reflection due"), upNext && /*#__PURE__*/React.createElement("span", {
      className: "pill clay"
    }, /*#__PURE__*/React.createElement("span", {
      className: "pdot"
    }), "Up next")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 600
      }
    }, p.planned ? p.topic : /*#__PURE__*/React.createElement("span", {
      className: "muted",
      style: {
        fontWeight: 400,
        fontStyle: "italic"
      }
    }, "Tap to plan\u2026")), reflectionLogged && /*#__PURE__*/React.createElement("div", {
      className: "muted",
      style: {
        fontSize: 12,
        marginTop: 4,
        lineHeight: 1.45,
        maxWidth: 560
      }
    }, TODAY_REFLECTIONS.logged[i].summary)), /*#__PURE__*/React.createElement("div", {
      className: "row",
      style: {
        gap: 6
      }
    }, !p.planned && /*#__PURE__*/React.createElement("button", {
      className: "btn sm clay"
    }, Icon.Sparkle({
      w: 12,
      h: 12
    }), "Draft with AI"), reflectionMissing && /*#__PURE__*/React.createElement("button", {
      className: "btn sm clay"
    }, Icon.Plus({
      w: 12,
      h: 12
    }), "Add reflection"), reflectionLogged && /*#__PURE__*/React.createElement("button", {
      className: "btn sm"
    }, Icon.Pencil({
      w: 12,
      h: 12
    }), "Edit"), p.planned && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--mute-2)"
      }
    }, Icon.ChevRight({
      w: 14,
      h: 14
    })))));
  })));
}
Object.assign(window, {
  TeacherDashboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/school-portal/Today.jsx", error: String((e && e.message) || e) }); }

// ui_kits/school-portal/Weekly.jsx
try { (() => {
/* school-portal kit — Weekly Plan (subject-tabbed, 4-week grid) */

function TeacherWeeklyPlan() {
  const subs = ["math", "english", "science"];
  const [active, setActive] = useState("math");
  const weeks = WEEKLY_PLANS[active];
  const s = subjectOf(active);
  return /*#__PURE__*/React.createElement("div", {
    className: "grid",
    style: {
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      justifyContent: "space-between",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      fontSize: 13,
      marginBottom: 4
    }
  }, "Grade 3A \xB7 published by AMG \xB7 you may suggest edits"), /*#__PURE__*/React.createElement("h1", {
    className: "display",
    style: {
      fontSize: 32
    }
  }, "Weekly plan \xB7 May"), /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      fontSize: 13,
      marginTop: 6
    }
  }, "4 weeks \xB7 16 working days \xB7 aligned to the semester plan")), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn sm"
  }, Icon.Download({
    w: 13,
    h: 13
  }), "Export"), /*#__PURE__*/React.createElement("button", {
    className: "btn sm clay"
  }, Icon.Send({
    w: 13,
    h: 13
  }), "Suggest an edit"))), /*#__PURE__*/React.createElement("div", {
    className: "tabs"
  }, subs.map(k => {
    const sj = subjectOf(k);
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      className: active === k ? "on" : "",
      onClick: () => setActive(k)
    }, sj.name);
  })), /*#__PURE__*/React.createElement("div", {
    className: subClass(active) + " card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-h",
    style: {
      background: "var(--sct)",
      borderBottom: "1px solid var(--line-soft)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pill",
    style: {
      background: "#fff",
      color: "var(--sc)"
    }
  }, s.short), /*#__PURE__*/React.createElement("h3", {
    style: {
      color: "var(--sc)"
    }
  }, s.name, " \xB7 Grade 3A")), /*#__PURE__*/React.createElement("span", {
    className: "muted",
    style: {
      fontSize: 12
    }
  }, "Book 1 \xB7 Term 1")), /*#__PURE__*/React.createElement("table", {
    className: "tbl"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: {
      width: 120
    }
  }, "Week"), /*#__PURE__*/React.createElement("th", {
    style: {
      width: 230
    }
  }, "Chapter / focus"), /*#__PURE__*/React.createElement("th", null, "Methodology"), /*#__PURE__*/React.createElement("th", {
    style: {
      width: 200
    }
  }, "Homework"), /*#__PURE__*/React.createElement("th", {
    style: {
      width: 220
    }
  }, "Activity"))), /*#__PURE__*/React.createElement("tbody", null, weeks.map(w => /*#__PURE__*/React.createElement("tr", {
    key: w.week,
    style: w.status === "current" ? {
      background: "var(--clay-tint)"
    } : null
  }, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 13.5
    }
  }, "Week ", w.week), /*#__PURE__*/React.createElement("div", {
    className: "mono muted",
    style: {
      fontSize: 11,
      marginTop: 2
    }
  }, w.range), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, w.status === "done" && /*#__PURE__*/React.createElement("span", {
    className: "pill sage",
    style: {
      fontSize: 10.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pdot"
  }), "Done"), w.status === "current" && /*#__PURE__*/React.createElement("span", {
    className: "pill clay",
    style: {
      fontSize: 10.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pdot"
  }), "This week"), w.status === "planned" && /*#__PURE__*/React.createElement("span", {
    className: "pill line",
    style: {
      fontSize: 10.5
    }
  }, "Upcoming"))), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13
    }
  }, w.chapter), /*#__PURE__*/React.createElement("div", {
    className: "muted",
    style: {
      fontSize: 12,
      marginTop: 3
    }
  }, w.sub), /*#__PURE__*/React.createElement("div", {
    className: "mono muted",
    style: {
      fontSize: 11,
      marginTop: 5
    }
  }, "pp. ", w.pages)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      lineHeight: 1.5,
      color: "var(--ink)"
    }
  }, w.methodology)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      lineHeight: 1.5,
      color: "var(--mute)"
    }
  }, w.homework)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gap: 7,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--sc)",
      marginTop: 1
    }
  }, Icon.Star({
    w: 13,
    h: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      lineHeight: 1.5
    }
  }, w.activity)))))))));
}
Object.assign(window, {
  TeacherWeeklyPlan
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/school-portal/Weekly.jsx", error: String((e && e.message) || e) }); }

// ui_kits/school-portal/app.jsx
try { (() => {
/* school-portal kit — router + mount */

function Placeholder({
  title,
  hint
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: "56px 32px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "av lg sub-sci",
    style: {
      background: "var(--sage-tint)",
      color: "var(--sage)",
      margin: "0 auto 16px"
    }
  }, Icon.Plan({
    w: 22,
    h: 22
  })), /*#__PURE__*/React.createElement("h2", {
    className: "display",
    style: {
      fontSize: 26
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    className: "muted",
    style: {
      maxWidth: 480,
      margin: "10px auto 0",
      fontSize: 14,
      lineHeight: 1.5
    }
  }, hint));
}
const CRUMB = {
  dashboard: "Today",
  classes: "My Classes",
  daily: "Daily Planner",
  reflection: "Reflections",
  weeklyPlan: "Weekly Plan",
  semesterPlan: "Semester Plan",
  remarks: "Remarks",
  guidance: "Ask for Guidance"
};
function App() {
  const [page, setPage] = useState("dashboard");
  const go = p => setPage(p);
  const crumbs = ["Teacher · Saira Khan", CRUMB[page] || ""];
  let view;
  if (page === "dashboard") view = /*#__PURE__*/React.createElement(TeacherDashboard, {
    go: go
  });else if (page === "weeklyPlan") view = /*#__PURE__*/React.createElement(TeacherWeeklyPlan, null);else if (page === "remarks") view = /*#__PURE__*/React.createElement(RemarksPage, null);else view = /*#__PURE__*/React.createElement(Placeholder, {
    title: CRUMB[page] + " — in this kit",
    hint: `The "${CRUMB[page]}" surface follows the same Oxford Royal shell. This kit ships the Today dashboard, Weekly Plan and Remarks as fully-built reference screens; the rest reuse these same components.`
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "app"
  }, /*#__PURE__*/React.createElement(Sidebar, {
    page: page,
    onPage: setPage
  }), /*#__PURE__*/React.createElement(Topbar, {
    crumbs: crumbs
  }), /*#__PURE__*/React.createElement("main", {
    className: "main"
  }, view));
}
ReactDOM.createRoot(document.getElementById("app")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/school-portal/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/school-portal/data.jsx
try { (() => {
/* school-portal kit — data (trimmed from PlanIt reference, Grade 3A · Wed 20 May 2026) */

const SUBJECTS = [{
  key: "english",
  short: "ENG",
  name: "English",
  tone: "sub-eng"
}, {
  key: "math",
  short: "MAT",
  name: "Mathematics",
  tone: "sub-mat"
}, {
  key: "science",
  short: "SCI",
  name: "Science",
  tone: "sub-sci"
}, {
  key: "social",
  short: "SOC",
  name: "Social Studies",
  tone: "sub-soc"
}, {
  key: "urdu",
  short: "URD",
  name: "Urdu",
  tone: "sub-urd"
}, {
  key: "islamiat",
  short: "ISL",
  name: "Islamiat",
  tone: "sub-isl"
}, {
  key: "art",
  short: "ART",
  name: "Art & Craft",
  tone: "sub-art"
}, {
  key: "pe",
  short: "PE",
  name: "Physical Education",
  tone: "sub-pe"
}];
const subjectOf = key => SUBJECTS.find(s => s.key === key) || {
  short: "·",
  name: "Break",
  tone: ""
};
const subClass = key => subjectOf(key).tone || "";
const TEACHER = {
  name: "Saira Khan",
  initials: "SK",
  color: "#6E8E5E",
  sub: "Grade 3 · Homeroom"
};
const TODAY = {
  dayName: "Wednesday",
  date: "20 May 2026",
  dayNum: 20,
  weekNum: 3
};
const NAV = [{
  key: "dashboard",
  label: "Today",
  icon: "Home"
}, {
  key: "classes",
  label: "My Classes",
  icon: "Classes"
}, {
  key: "daily",
  label: "Daily Planner",
  icon: "Plan",
  badge: "AI"
}, {
  key: "reflection",
  label: "Reflections",
  icon: "Book"
}, {
  key: "weeklyPlan",
  label: "Weekly Plan",
  icon: "Calendar"
}, {
  key: "semesterPlan",
  label: "Semester Plan",
  icon: "Layers"
}, {
  key: "remarks",
  label: "Remarks",
  icon: "Inbox",
  badge: 2
}, {
  key: "guidance",
  label: "Ask for Guidance",
  icon: "AI"
}];
const DAILY_PERIODS = [{
  p: 1,
  time: "08:00 – 08:40",
  subject: "english",
  topic: "Vocabulary in context — Word Detective",
  standard: "Wk3 · EN Vocab",
  planned: true,
  objectives: ["Use context clues to infer meaning", "Justify inferences with text evidence"],
  activities: ["Word-detective on p.56", "Pair share", "Exit ticket"]
}, {
  p: 2,
  time: "08:40 – 09:20",
  subject: "math",
  topic: "Word problems with × — Stations",
  standard: "Wk3 · MA Word Pbms",
  planned: true,
  objectives: ["Identify the operation from the story", "Draw a bar model"],
  activities: ["Station 1: Shopping", "Station 2: Sharing", "Station 3: Mixed"]
}, {
  p: 3,
  time: "09:20 – 10:00",
  subject: "social",
  topic: "Helpers — Postal worker",
  standard: "Wk3 · SS Helpers",
  planned: true,
  objectives: ["Describe a postal worker's day"],
  activities: ["Discussion", "Letter writing", "Roleplay"]
}, {
  p: 0,
  time: "10:00 – 10:20",
  subject: "break",
  topic: "Morning Break"
}, {
  p: 4,
  time: "10:20 – 11:00",
  subject: "science",
  topic: "Photosynthesis intro",
  standard: "Wk3 · SCI Photosynth.",
  planned: true,
  objectives: ["Describe what plants need"],
  activities: ["Role-play", "Diagram in journal", "Q&A"]
}, {
  p: 5,
  time: "11:00 – 11:40",
  subject: "urdu",
  topic: "Mafhoom — 'Hamara Watan'",
  standard: "Wk3 · URD Nazm",
  planned: true,
  objectives: ["Understand the nazm"],
  activities: ["Recitation", "Group reading"]
}, {
  p: 6,
  time: "11:40 – 12:20",
  subject: "islamiat",
  topic: "—",
  planned: false
}, {
  p: 0,
  time: "12:20 – 12:50",
  subject: "break",
  topic: "Lunch & Prayer"
}, {
  p: 7,
  time: "12:50 – 13:30",
  subject: "art",
  topic: "Leaf printing — symmetry",
  planned: true,
  objectives: ["Create a symmetric print"],
  activities: ["Collect leaves", "Paint + press"]
}, {
  p: 8,
  time: "13:30 – 14:10",
  subject: "pe",
  topic: "—",
  planned: false
}];
const TODAY_REFLECTIONS = {
  taughtCount: 3,
  logged: {
    0: {
      mood: "🙂",
      when: "08:45",
      summary: "Word-detective hooked most of them. 22/24 used a context clue correctly on the exit slip."
    }
  }
};
const WEEKLY_PLANS = {
  math: [{
    week: 1,
    range: "04–08 May",
    chapter: "Pre-multiplication recap",
    sub: "Skip counting, doubles, arrays",
    pages: "1–13",
    methodology: "Games to introduce × as repeated addition. Class chant for 2× and 5× tables.",
    homework: "Page 12, 13 — chart of 2× table",
    activity: "Skip-Count Chant + Array Hunt",
    status: "done"
  }, {
    week: 2,
    range: "11–15 May",
    chapter: "2-digit × 1-digit",
    sub: "Area model, expanded form",
    pages: "14–35",
    methodology: "Whiteboard demo of area boxes; pair-work with manipulatives; gradual release.",
    homework: "Workbook p. 42 — Q1 to Q5",
    activity: "Multiplication Bingo (28 cards)",
    status: "done"
  }, {
    week: 3,
    range: "18–22 May",
    chapter: "Word problems with ×",
    sub: "Identifying operations, bar models",
    pages: "36–48",
    methodology: "Story-problem stations rotating in 4 groups; reasoning aloud.",
    homework: "Page 29, 30, 33 — Word problems",
    activity: "Real-life shopping scenarios — student stalls",
    status: "current"
  }, {
    week: 4,
    range: "25–29 May",
    chapter: "REVISION + TEST",
    sub: "Mixed practice, unit test",
    pages: "—",
    methodology: "Reteach weak areas from W3 exit tickets; 20-min quiz on Wed.",
    homework: "Practice worksheet (printed)",
    activity: "Math fluency relay race",
    status: "planned"
  }],
  english: [{
    week: 1,
    range: "04–08 May",
    chapter: "Orientation week",
    sub: "Orientation week",
    pages: "—",
    methodology: "—",
    homework: "—",
    activity: "—",
    status: "done"
  }, {
    week: 2,
    range: "11–15 May",
    chapter: "Reading: The Kind Squirrel",
    sub: "Character traits, comprehension",
    pages: "42–55",
    methodology: "Read-aloud + think-aloud; turn-and-talk; T-chart of character traits.",
    homework: "Read p.50–53; answer 3 Qs",
    activity: "Partner retell with story strips",
    status: "done"
  }, {
    week: 3,
    range: "18–22 May",
    chapter: "Vocabulary in context",
    sub: "5 new words; context clues",
    pages: "56–60",
    methodology: "Word-detective: highlight clues, infer meaning, justify.",
    homework: "Use each word in a sentence",
    activity: "Vocabulary musical chairs",
    status: "current"
  }, {
    week: 4,
    range: "25–29 May",
    chapter: "Descriptive writing",
    sub: "Adjectives, sensory details",
    pages: "61–66",
    methodology: "Modelled writing on the board; shared writing in pairs; independent paragraph.",
    homework: "Write a paragraph: 'A kind person I know'",
    activity: "Adjective scavenger hunt",
    status: "planned"
  }],
  science: [{
    week: 1,
    range: "04–08 May",
    chapter: "Parts of a plant",
    sub: "Roots, stems, leaves, flowers",
    pages: "21–28",
    methodology: "Real plant observation + labelled diagram sketching.",
    homework: "Label a plant diagram",
    activity: "Bring a small plant from home",
    status: "done"
  }, {
    week: 2,
    range: "11–15 May",
    chapter: "Function of each part",
    sub: "Roots absorb, stems support",
    pages: "29–34",
    methodology: "Demo: celery in coloured water; group discussion of findings.",
    homework: "Worksheet p.31",
    activity: "Celery + food colouring log",
    status: "done"
  }, {
    week: 3,
    range: "18–22 May",
    chapter: "Photosynthesis (intro)",
    sub: "Sunlight, water, air",
    pages: "35–40",
    methodology: "Diagram + role-play of photosynthesis.",
    homework: "Draw the photosynthesis cycle",
    activity: "Sunlight experiment",
    status: "current"
  }, {
    week: 4,
    range: "25–29 May",
    chapter: "Plant journal & assessment",
    sub: "Reflection, sketching",
    pages: "—",
    methodology: "Journals reviewed; oral question round.",
    homework: "Finish plant journal",
    activity: "Garden walk + sketch",
    status: "planned"
  }]
};
const REMARKS = [{
  id: "r1",
  plan: "Daily Plan · Tue 19 May · Math (P2)",
  from: {
    name: "Ayesha Malik",
    role: "TRO — Primary",
    color: "#C26A3F",
    initials: "AM"
  },
  when: "Yesterday · 18:42",
  status: "open",
  target: "Activity — Word problem stations",
  body: "Loved the bar-model intro! For the 4 students struggling with word problems, add a scaffolded version (drawn boxes) before they attempt independently. Otherwise this is a strong plan.",
  replies: [{
    from: {
      name: "Saira Khan",
      role: "You",
      color: "#6E8E5E",
      initials: "SK"
    },
    when: "Today · 07:14",
    body: "Good catch — I've added pre-drawn bar models for Station 1 (Hamza, Salman, Bilal, Eshaal). Will share photos at end of day."
  }]
}, {
  id: "r2",
  plan: "Daily Plan · Wed 20 May · Math (P2)",
  from: {
    name: "Ayesha Malik",
    role: "TRO — Primary",
    color: "#C26A3F",
    initials: "AM"
  },
  when: "Today · 09:02",
  status: "open",
  target: "Standard tagging",
  body: "Please tag this period to Wk3 Math Word Problems in the weekly plan — it's showing as unaligned on my tracker.",
  replies: []
}, {
  id: "r3",
  plan: "Reflection · Mon 18 May · Math",
  from: {
    name: "Ayesha Malik",
    role: "TRO — Primary",
    color: "#C26A3F",
    initials: "AM"
  },
  when: "Mon · 17:30",
  status: "resolved",
  target: "Whole reflection",
  body: "Your reflection noted 6 students didn't reach mastery on the area model. Could you share which scaffolds worked for them in this morning's reteach?",
  replies: [{
    from: {
      name: "Saira Khan",
      role: "You",
      color: "#6E8E5E",
      initials: "SK"
    },
    when: "Tue · 08:05",
    body: "Sure — I used pre-decomposed numbers (20+3) × 4 instead of 23 × 4 to start. Photos in the Grade 3A drive."
  }]
}];
Object.assign(window, {
  SUBJECTS,
  subjectOf,
  subClass,
  TEACHER,
  TODAY,
  NAV,
  DAILY_PERIODS,
  TODAY_REFLECTIONS,
  WEEKLY_PLANS,
  REMARKS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/school-portal/data.jsx", error: String((e && e.message) || e) }); }

})();
