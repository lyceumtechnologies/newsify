/* newsify — redesign showcase: the app live in a desktop (light) + phone (dark) frame */
import type { ReactNode } from 'react'
import { ChromeWindow } from './BrowserWindow'
import { IOSDevice } from './IOSFrame'

function PhoneScreen() {
  return (
    <IOSDevice width={392} height={848} dark>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0E0E0E' }}>
        <div style={{ height: 52, flex: 'none' }} />
        <iframe
          src="app.html?theme=dark"
          title="newsify mobile"
          style={{ flex: 1, width: '100%', borderRadius: 0 }}
        />
        <div style={{ height: 20, flex: 'none' }} />
      </div>
    </IOSDevice>
  )
}

function LegendRow({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="lrow">
      <div className="k">{k}</div>
      {children}
    </div>
  )
}

export default function Showcase() {
  return (
    <div className="wrap">
      <div className="head">
        <div>
          <div className="eyebrow">
            <span className="brandmark">n</span>
            newsify · redesign
          </div>
          <h1>
            A faster, friendlier way to read the world<span className="dot">.</span>
          </h1>
          <p className="sub">
            One typeface (Outfit), a clean light + dark system, region and topic filters, a swipeable brief mode,
            save-for-later and live tickers — built to feel effortless. Both frames below are fully interactive.
          </p>
        </div>
        <div className="legend">
          <LegendRow k="✨">Single Outfit type system</LegendRow>
          <LegendRow k="◐">Light + dark, auto-detected</LegendRow>
          <LegendRow k="⇄">Swipe-to-save brief mode</LegendRow>
          <LegendRow k="⚑">World + country-wise feeds</LegendRow>
        </div>
      </div>
      <div className="frames">
        <div>
          <div className="frame-label">
            Web
            <span className="pill pill-light">newsify.online</span>
          </div>
          <ChromeWindow
            width={1080}
            height={720}
            url="newsify.online"
            tabs={[{ title: 'newsify. — Latest news' }, { title: 'New Tab' }]}
          >
            <iframe src="app.html?theme=light" title="newsify web" style={{ width: '100%', height: '100%' }} />
          </ChromeWindow>
          <p className="hint">The desktop layout: top bar + trending/live rail. Filter by region/topic, ⌘K to search.</p>
        </div>
        <div>
          <div className="frame-label">
            App
            <span className="pill pill-dark">iOS · Dark</span>
          </div>
          <PhoneScreen />
          <p className="hint">The mobile layout: bottom dock + swipe FAB. Tap ⚡ for Swipe Mode — right to save, left to skip.</p>
        </div>
      </div>
    </div>
  )
}
