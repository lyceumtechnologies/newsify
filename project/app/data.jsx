/* ============ newsify — icons + mock data ============ */
const { createElement: h } = React;

/* ---- line icons: 24x24, stroke 1.8, round ---- */
function mkIcon(paths, fill) {
  return function Ic({ size = 22, stroke = 1.8, ...p }) {
    return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: fill ? 'currentColor' : 'none',
      stroke: fill ? 'none' : 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round', ...p },
      paths.map((d, i) => h('path', { key: i, d })));
  };
}
const Icon = {
  Home:   mkIcon(['M3 10.5 12 4l9 6.5', 'M5 9.5V20h14V9.5', 'M9.5 20v-5h5v5']),
  Compass:mkIcon(['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'm15.5 8.5-2 5-5 2 2-5 5-2Z']),
  Bolt:   mkIcon(['M13 2 4 14h7l-1 8 9-12h-7l1-8Z']),
  Bookmark:mkIcon(['M6 4h12v17l-6-4-6 4V4Z']),
  BookmarkF:mkIcon(['M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z'], true),
  Search: mkIcon(['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.3-4.3']),
  Bell:   mkIcon(['M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9', 'M13.7 21a2 2 0 0 1-3.4 0']),
  Sun:    mkIcon(['M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z','M12 1v2','M12 21v2','M4.2 4.2l1.4 1.4','M18.4 18.4l1.4 1.4','M1 12h2','M21 12h2','M4.2 19.8l1.4-1.4','M18.4 5.6l1.4-1.4']),
  Moon:   mkIcon(['M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z']),
  Heart:  mkIcon(['M12 20.3 4.2 12.5a4.6 4.6 0 0 1 6.5-6.5l1.3 1.3 1.3-1.3a4.6 4.6 0 0 1 6.5 6.5L12 20.3Z']),
  HeartF: mkIcon(['M12 20.3 4.2 12.5a4.6 4.6 0 0 1 6.5-6.5l1.3 1.3 1.3-1.3a4.6 4.6 0 0 1 6.5 6.5L12 20.3Z'], true),
  Share:  mkIcon(['M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z','M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z','M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z','m8.6 13.5 6.8 4','m15.4 6.5-6.8 4']),
  Clock:  mkIcon(['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z','M12 7v5l3 2']),
  ChevR:  mkIcon(['m9 5 7 7-7 7']),
  ChevL:  mkIcon(['m15 5-7 7 7 7']),
  ArrowL: mkIcon(['M19 12H5','m12 19-7-7 7-7']),
  Close:  mkIcon(['M18 6 6 18','M6 6l12 12']),
  Globe:  mkIcon(['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z','M2 12h20','M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z']),
  Pin:    mkIcon(['M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z','M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z']),
  Skip:   mkIcon(['M18 6 6 18','M6 6l12 12']),
  Plus:   mkIcon(['M12 5v14','M5 12h14']),
  Cmd:    mkIcon(['M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6Z']),
  Listen: mkIcon(['M11 5 6 9H3v6h3l5 4V5Z','M15.5 8.5a5 5 0 0 1 0 7','M18.5 5.5a9 9 0 0 1 0 13']),
  Fire:   mkIcon(['M12 22c4 0 7-2.8 7-7 0-3-2-5-3-7-.5 1.5-1.5 2-2.5 2 .5-2.5-1-5-3.5-7 .5 4-3 5-3 9 0 4.2 3 10 8 10Z']),
  Eye:    mkIcon(['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z','M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z']),
  Check:  mkIcon(['M20 6 9 17l-5-5']),
  User:   mkIcon(['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z','M4 21a8 8 0 0 1 16 0']),
  Settings:mkIcon(['M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z','M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.5-2-3.4-2.3 1a7.6 7.6 0 0 0-2.6-1.5L14 2h-4l-.5 2.6A7.6 7.6 0 0 0 6.9 6L4.6 5l-2 3.4 2 1.5a7.6 7.6 0 0 0 0 3l-2 1.5 2 3.4 2.3-1a7.6 7.6 0 0 0 2.6 1.5L10 22h4l.5-2.6a7.6 7.6 0 0 0 2.6-1.5l2.3 1 2-3.4-2-1.5Z']),
  Sparkle:mkIcon(['M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z','M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z']),
};

/* ---- countries ---- */
const COUNTRIES = [
  { id: 'world', code: '🌐', name: 'Worldwide', short: 'World' },
  { id: 'pk', code: 'PK', name: 'Pakistan', short: 'Pakistan' },
  { id: 'us', code: 'US', name: 'United States', short: 'USA' },
  { id: 'gb', code: 'GB', name: 'United Kingdom', short: 'UK' },
  { id: 'in', code: 'IN', name: 'India', short: 'India' },
  { id: 'ae', code: 'AE', name: 'UAE', short: 'UAE' },
  { id: 'au', code: 'AU', name: 'Australia', short: 'AU' },
];

/* ---- categories (id, label, color var) ---- */
const CATS = [
  { id: 'all',     label: 'For You',  c: 'var(--coral)' },
  { id: 'trend',   label: 'Trending', c: 'var(--c-trend)' },
  { id: 'world',   label: 'World',    c: 'var(--c-world)' },
  { id: 'biz',     label: 'Business', c: 'var(--c-biz)' },
  { id: 'tech',    label: 'Tech',     c: 'var(--c-tech)' },
  { id: 'ai',      label: 'AI',       c: 'var(--c-ai)' },
  { id: 'sport',   label: 'Sports',   c: 'var(--c-sport)' },
  { id: 'crypto',  label: 'Crypto',   c: 'var(--c-crypto)' },
  { id: 'climate', label: 'Climate',  c: 'var(--c-climate)' },
  { id: 'culture', label: 'Culture',  c: 'var(--c-culture)' },
];
const CAT_META = {
  trend:  { label: 'Trending', c: '#FF4536', ico: 'Fire' },
  world:  { label: 'World',    c: '#5566F0', ico: 'Globe' },
  biz:    { label: 'Business', c: '#3B82F6', ico: 'Bolt' },
  tech:   { label: 'Tech',     c: '#06B6D4', ico: 'Settings' },
  ai:     { label: 'AI',       c: '#8B5CF6', ico: 'Sparkle' },
  sport:  { label: 'Sports',   c: '#1FAE6B', ico: 'Bolt' },
  crypto: { label: 'Crypto',   c: '#F0A41F', ico: 'Bolt' },
  climate:{ label: 'Climate',  c: '#15B3A6', ico: 'Globe' },
  culture:{ label: 'Culture',  c: '#EC4899', ico: 'Sparkle' },
};

/* ---- articles (original, neutral fictional copy) ---- */
const BODY = [
  "Officials briefed reporters early on Saturday, outlining a framework that negotiators say could ease tensions if both sides hold to the agreed timeline. Analysts cautioned that the details remain fluid.",
  "The announcement lands amid a busy week of diplomacy, with several delegations arriving for talks expected to stretch into the weekend. Markets reacted cautiously to the news.",
  "Supporters welcomed the move as overdue, while critics questioned how it would be funded. Independent observers say the coming months will be a real test of the plan's ambitions.",
];
function para(seed) { return BODY[seed % BODY.length]; }

let _id = 0;
function A(o) {
  return {
    id: 'a' + (_id++),
    likes: 40 + ((_id * 37) % 900),
    views: (1 + (_id * 7) % 40) + '.' + ((_id * 3) % 9) + 'k',
    read: 2 + (_id % 6),
    body: [para(_id), para(_id + 1), para(_id + 2)],
    ...o,
  };
}

const ARTICLES = [
  A({ title: "Climate envoys reach last-minute deal to expand clean-energy fund", summary: "Negotiators agreed a financing package after two days of talks, unlocking billions for the energy transition across emerging economies.", cat: 'climate', src: 'Global Wire', country: ['world'], live: true, hot: true, t: '12m' }),
  A({ title: "Markets steady as central bank signals a slower path on rates", summary: "Investors trimmed bets on further hikes after the chair struck a measured tone, pointing to cooling inflation data.", cat: 'biz', src: 'Market Desk', country: ['world','us'], t: '34m', hot: true }),
  A({ title: "New open model tops benchmarks while running on a single laptop", summary: "Researchers say the compact system matches far larger ones on reasoning tasks, reigniting the efficiency debate.", cat: 'ai', src: 'The Circuit', country: ['world','us'], live: true, t: '1h', hot: true }),
  A({ title: "National side seals series with a record run-chase under lights", summary: "A composed century anchored the innings as the team overhauled a daunting target with three overs to spare.", cat: 'sport', src: 'Sportline', country: ['pk','in'], t: '2h', hot: true }),
  A({ title: "City unveils plan to plant a million trees along its riverfront", summary: "The decade-long project aims to cool neighbourhoods and cut flooding, with the first saplings going in next month.", cat: 'climate', src: 'City Brief', country: ['pk'], t: '3h' }),
  A({ title: "Tech giants pledge new safeguards for teen accounts", summary: "The changes default younger users into stricter privacy settings and limit late-night notifications.", cat: 'tech', src: 'Wire 9', country: ['us','gb'], t: '3h' }),
  A({ title: "Bitcoin steadies near a key level as ETF inflows resume", summary: "Traders eyed a fresh wave of institutional buying after a volatile fortnight for digital assets.", cat: 'crypto', src: 'ChainDesk', country: ['world','us'], t: '4h' }),
  A({ title: "Landmark museum reopens after a five-year restoration", summary: "Visitors got their first look at refreshed galleries and a soaring new atrium built around the original façade.", cat: 'culture', src: 'The Arts Desk', country: ['gb'], t: '5h' }),
  A({ title: "Floods recede as relief teams reach cut-off valleys", summary: "Aid convoys delivered supplies to communities isolated for days, while forecasters warned of more rain ahead.", cat: 'world', src: 'Frontline', country: ['pk'], live: true, t: '5h' }),
  A({ title: "Startup's solid-state battery promises 600-mile range", summary: "The firm says pilot cells charge in minutes and hold up over thousands of cycles, with road tests planned next year.", cat: 'tech', src: 'The Circuit', country: ['us'], t: '6h', hot: true }),
  A({ title: "League announces expansion clubs in two new cities", summary: "The move adds tens of thousands of seats and brings top-flight football to fast-growing regions.", cat: 'sport', src: 'Sportline', country: ['us','gb'], t: '7h' }),
  A({ title: "Diplomats open fresh round of trade talks in the capital", summary: "Both sides described the mood as constructive, with tariffs and supply chains topping the agenda.", cat: 'world', src: 'Global Wire', country: ['in','world'], t: '8h' }),
  A({ title: "Inflation eases to a three-year low, lifting household mood", summary: "Falling food and fuel prices drove the slowdown, though rents remain stubbornly high in big cities.", cat: 'biz', src: 'Market Desk', country: ['gb'], t: '9h' }),
  A({ title: "Researchers map an ocean current that shapes monsoon rains", summary: "The findings could sharpen seasonal forecasts for hundreds of millions of people across the region.", cat: 'climate', src: 'Science Now', country: ['in','world'], t: '10h' }),
  A({ title: "Indie film sweeps the festival's top three awards", summary: "The low-budget drama charmed critics and audiences alike, marking a breakout for its first-time director.", cat: 'culture', src: 'The Arts Desk', country: ['us'], t: '11h' }),
  A({ title: "Regulators draft first rulebook for AI in healthcare", summary: "The proposed framework would require audits and clear labelling before tools reach clinics.", cat: 'ai', src: 'Policy Wire', country: ['gb','world'], t: '12h' }),
  A({ title: "Desert city switches its metro fully to solar power", summary: "Officials say the network now runs on renewable energy during daylight hours, a regional first.", cat: 'climate', src: 'Gulf Today', country: ['ae'], t: '13h' }),
  A({ title: "Exchange lists a new wave of tokenised treasury products", summary: "The launch blurs the line between traditional finance and crypto rails, drawing both interest and scrutiny.", cat: 'crypto', src: 'ChainDesk', country: ['ae','world'], t: '14h' }),
  A({ title: "Cricket board approves day-night Tests for the home season", summary: "The shift aims to draw bigger evening crowds and broaden the format's appeal among younger fans.", cat: 'sport', src: 'Sportline', country: ['pk'], t: '15h' }),
  A({ title: "Wildlife corridor reconnects two national parks", summary: "Conservationists hailed the link as a lifeline for migrating herds squeezed by new development.", cat: 'world', src: 'Frontline', country: ['au'], t: '16h' }),
  A({ title: "Quantum lab claims a stable qubit milestone", summary: "The team says error rates dropped sharply, a step toward machines that could outpace today's best.", cat: 'tech', src: 'Science Now', country: ['us','world'], t: '18h' }),
  A({ title: "Capital's new ring-road opens months ahead of schedule", summary: "Commuters expect shorter journeys as the long-delayed bypass finally connects the eastern suburbs.", cat: 'world', src: 'City Brief', country: ['pk'], t: '19h' }),
  A({ title: "Streaming giant bets big on interactive live shows", summary: "The format lets viewers vote in real time, a gamble on keeping younger audiences glued to the screen.", cat: 'culture', src: 'Wire 9', country: ['us','gb'], t: '21h' }),
  A({ title: "Small-cap rally broadens as confidence returns to markets", summary: "Analysts say the move signals investors are looking beyond the mega-caps that led the year's gains.", cat: 'biz', src: 'Market Desk', country: ['us'], t: '22h' }),
  A({ title: "University team's drone delivers vaccines to remote clinics", summary: "The pilot cut delivery times from hours to minutes across a cluster of mountain villages.", cat: 'tech', src: 'The Circuit', country: ['in'], t: '1d' }),
  A({ title: "Heatwave records tumble as cities trial cool-roof rules", summary: "New building codes push reflective surfaces and shade as summers grow longer and fiercer.", cat: 'climate', src: 'Global Wire', country: ['au','world'], t: '1d' }),
];

Object.assign(window, { Icon, COUNTRIES, CATS, CAT_META, ARTICLES, para });
