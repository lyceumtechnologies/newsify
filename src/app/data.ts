/* ============ newsify — mock data ============ */
import type { Article, CatId, Category, CatMeta, Country } from './types'

/* ---- countries ---- */
export const COUNTRIES: Country[] = [
  { id: 'world', code: '🌐', name: 'Worldwide', short: 'World' },
  { id: 'pk', code: 'PK', name: 'Pakistan', short: 'Pakistan' },
  { id: 'us', code: 'US', name: 'United States', short: 'USA' },
  { id: 'gb', code: 'GB', name: 'United Kingdom', short: 'UK' },
  { id: 'in', code: 'IN', name: 'India', short: 'India' },
  { id: 'ae', code: 'AE', name: 'UAE', short: 'UAE' },
  { id: 'au', code: 'AU', name: 'Australia', short: 'AU' },
]

/* ---- categories (id, label, color var) ---- */
export const CATS: Category[] = [
  { id: 'all', label: 'For You', c: 'var(--coral)' },
  { id: 'trend', label: 'Trending', c: 'var(--c-trend)' },
  { id: 'world', label: 'World', c: 'var(--c-world)' },
  { id: 'biz', label: 'Business', c: 'var(--c-biz)' },
  { id: 'tech', label: 'Tech', c: 'var(--c-tech)' },
  { id: 'ai', label: 'AI', c: 'var(--c-ai)' },
  { id: 'sport', label: 'Sports', c: 'var(--c-sport)' },
  { id: 'crypto', label: 'Crypto', c: 'var(--c-crypto)' },
  { id: 'climate', label: 'Climate', c: 'var(--c-climate)' },
  { id: 'culture', label: 'Culture', c: 'var(--c-culture)' },
]

export const CAT_META: Record<string, CatMeta> = {
  trend: { label: 'Trending', c: '#FF4536', ico: 'Fire' },
  world: { label: 'World', c: '#5566F0', ico: 'Globe' },
  biz: { label: 'Business', c: '#3B82F6', ico: 'Bolt' },
  tech: { label: 'Tech', c: '#06B6D4', ico: 'Settings' },
  ai: { label: 'AI', c: '#8B5CF6', ico: 'Sparkle' },
  sport: { label: 'Sports', c: '#1FAE6B', ico: 'Bolt' },
  crypto: { label: 'Crypto', c: '#F0A41F', ico: 'Bolt' },
  climate: { label: 'Climate', c: '#15B3A6', ico: 'Globe' },
  culture: { label: 'Culture', c: '#EC4899', ico: 'Sparkle' },
}

/* ---- articles (original, neutral fictional copy) ---- */
const BODY = [
  "Officials briefed reporters early on Saturday, outlining a framework that negotiators say could ease tensions if both sides hold to the agreed timeline. Analysts cautioned that the details remain fluid.",
  "The announcement lands amid a busy week of diplomacy, with several delegations arriving for talks expected to stretch into the weekend. Markets reacted cautiously to the news.",
  "Supporters welcomed the move as overdue, while critics questioned how it would be funded. Independent observers say the coming months will be a real test of the plan's ambitions.",
]
export function para(seed: number): string {
  return BODY[seed % BODY.length]
}

let _id = 0
type ArticleSeed = Omit<Article, 'id' | 'likes' | 'views' | 'read' | 'body'>
function A(o: ArticleSeed): Article {
  _id++
  return {
    id: 'a' + (_id - 1),
    likes: 40 + ((_id * 37) % 900),
    views: (1 + ((_id * 7) % 40)) + '.' + ((_id * 3) % 9) + 'k',
    read: 2 + (_id % 6),
    body: [para(_id), para(_id + 1), para(_id + 2)],
    ...o,
  }
}

export const ARTICLES: Article[] = [
  A({ title: "Climate envoys reach last-minute deal to expand clean-energy fund", summary: "Negotiators agreed a financing package after two days of talks, unlocking billions for the energy transition across emerging economies.", cat: 'climate', src: 'Global Wire', country: ['world'], live: true, hot: true, t: '12m' }),
  A({ title: "Markets steady as central bank signals a slower path on rates", summary: "Investors trimmed bets on further hikes after the chair struck a measured tone, pointing to cooling inflation data.", cat: 'biz', src: 'Market Desk', country: ['world', 'us'], t: '34m', hot: true }),
  A({ title: "New open model tops benchmarks while running on a single laptop", summary: "Researchers say the compact system matches far larger ones on reasoning tasks, reigniting the efficiency debate.", cat: 'ai', src: 'The Circuit', country: ['world', 'us'], live: true, t: '1h', hot: true }),
  A({ title: "National side seals series with a record run-chase under lights", summary: "A composed century anchored the innings as the team overhauled a daunting target with three overs to spare.", cat: 'sport', src: 'Sportline', country: ['pk', 'in'], t: '2h', hot: true }),
  A({ title: "City unveils plan to plant a million trees along its riverfront", summary: "The decade-long project aims to cool neighbourhoods and cut flooding, with the first saplings going in next month.", cat: 'climate', src: 'City Brief', country: ['pk'], t: '3h' }),
  A({ title: "Tech giants pledge new safeguards for teen accounts", summary: "The changes default younger users into stricter privacy settings and limit late-night notifications.", cat: 'tech', src: 'Wire 9', country: ['us', 'gb'], t: '3h' }),
  A({ title: "Bitcoin steadies near a key level as ETF inflows resume", summary: "Traders eyed a fresh wave of institutional buying after a volatile fortnight for digital assets.", cat: 'crypto', src: 'ChainDesk', country: ['world', 'us'], t: '4h' }),
  A({ title: "Landmark museum reopens after a five-year restoration", summary: "Visitors got their first look at refreshed galleries and a soaring new atrium built around the original façade.", cat: 'culture', src: 'The Arts Desk', country: ['gb'], t: '5h' }),
  A({ title: "Floods recede as relief teams reach cut-off valleys", summary: "Aid convoys delivered supplies to communities isolated for days, while forecasters warned of more rain ahead.", cat: 'world', src: 'Frontline', country: ['pk'], live: true, t: '5h' }),
  A({ title: "Startup's solid-state battery promises 600-mile range", summary: "The firm says pilot cells charge in minutes and hold up over thousands of cycles, with road tests planned next year.", cat: 'tech', src: 'The Circuit', country: ['us'], t: '6h', hot: true }),
  A({ title: "League announces expansion clubs in two new cities", summary: "The move adds tens of thousands of seats and brings top-flight football to fast-growing regions.", cat: 'sport', src: 'Sportline', country: ['us', 'gb'], t: '7h' }),
  A({ title: "Diplomats open fresh round of trade talks in the capital", summary: "Both sides described the mood as constructive, with tariffs and supply chains topping the agenda.", cat: 'world', src: 'Global Wire', country: ['in', 'world'], t: '8h' }),
  A({ title: "Inflation eases to a three-year low, lifting household mood", summary: "Falling food and fuel prices drove the slowdown, though rents remain stubbornly high in big cities.", cat: 'biz', src: 'Market Desk', country: ['gb'], t: '9h' }),
  A({ title: "Researchers map an ocean current that shapes monsoon rains", summary: "The findings could sharpen seasonal forecasts for hundreds of millions of people across the region.", cat: 'climate', src: 'Science Now', country: ['in', 'world'], t: '10h' }),
  A({ title: "Indie film sweeps the festival's top three awards", summary: "The low-budget drama charmed critics and audiences alike, marking a breakout for its first-time director.", cat: 'culture', src: 'The Arts Desk', country: ['us'], t: '11h' }),
  A({ title: "Regulators draft first rulebook for AI in healthcare", summary: "The proposed framework would require audits and clear labelling before tools reach clinics.", cat: 'ai', src: 'Policy Wire', country: ['gb', 'world'], t: '12h' }),
  A({ title: "Desert city switches its metro fully to solar power", summary: "Officials say the network now runs on renewable energy during daylight hours, a regional first.", cat: 'climate', src: 'Gulf Today', country: ['ae'], t: '13h' }),
  A({ title: "Exchange lists a new wave of tokenised treasury products", summary: "The launch blurs the line between traditional finance and crypto rails, drawing both interest and scrutiny.", cat: 'crypto', src: 'ChainDesk', country: ['ae', 'world'], t: '14h' }),
  A({ title: "Cricket board approves day-night Tests for the home season", summary: "The shift aims to draw bigger evening crowds and broaden the format's appeal among younger fans.", cat: 'sport', src: 'Sportline', country: ['pk'], t: '15h' }),
  A({ title: "Wildlife corridor reconnects two national parks", summary: "Conservationists hailed the link as a lifeline for migrating herds squeezed by new development.", cat: 'world', src: 'Frontline', country: ['au'], t: '16h' }),
  A({ title: "Quantum lab claims a stable qubit milestone", summary: "The team says error rates dropped sharply, a step toward machines that could outpace today's best.", cat: 'tech', src: 'Science Now', country: ['us', 'world'], t: '18h' }),
  A({ title: "Capital's new ring-road opens months ahead of schedule", summary: "Commuters expect shorter journeys as the long-delayed bypass finally connects the eastern suburbs.", cat: 'world', src: 'City Brief', country: ['pk'], t: '19h' }),
  A({ title: "Streaming giant bets big on interactive live shows", summary: "The format lets viewers vote in real time, a gamble on keeping younger audiences glued to the screen.", cat: 'culture', src: 'Wire 9', country: ['us', 'gb'], t: '21h' }),
  A({ title: "Small-cap rally broadens as confidence returns to markets", summary: "Analysts say the move signals investors are looking beyond the mega-caps that led the year's gains.", cat: 'biz', src: 'Market Desk', country: ['us'], t: '22h' }),
  A({ title: "University team's drone delivers vaccines to remote clinics", summary: "The pilot cut delivery times from hours to minutes across a cluster of mountain villages.", cat: 'tech', src: 'The Circuit', country: ['in'], t: '1d' }),
  A({ title: "Heatwave records tumble as cities trial cool-roof rules", summary: "New building codes push reflective surfaces and shade as summers grow longer and fiercer.", cat: 'climate', src: 'Global Wire', country: ['au', 'world'], t: '1d' }),
]

export const CAT_BY_ID: Record<CatId, Category | undefined> = Object.fromEntries(
  CATS.map((ct) => [ct.id, ct]),
) as Record<CatId, Category | undefined>
