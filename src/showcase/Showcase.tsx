/* newsify — the news website full-screen, with a mobile-design preview below */
import { IOSDevice } from './IOSFrame'

function PhoneScreen() {
  return (
    <IOSDevice width={392} height={848} dark>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0E0E0E' }}>
        <div style={{ height: 52, flex: 'none' }} />
        <iframe
          src="/app?theme=dark"
          title="newsify mobile"
          style={{ flex: 1, width: '100%', borderRadius: 0 }}
        />
        <div style={{ height: 20, flex: 'none' }} />
      </div>
    </IOSDevice>
  )
}

export default function Showcase() {
  return (
    <>
      {/* newsify, full screen — this is the news website */}
      <iframe src="/app?theme=light" title="newsify" className="app-frame" />

      {/* Below: how it looks when opened on a phone */}
      <section className="mobile-section">
        <div className="frame-label">
          On mobile
          <span className="pill pill-dark">Dark</span>
        </div>
        <PhoneScreen />
      </section>
    </>
  )
}
