import { Link } from 'react-router-dom'
import { t } from '../shared/tokens'

const menuLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Concepts", path: "/concepts" },
  { label: "Store Locator", path: "/store-locator" },
  { label: "News & Events", path: "/news-events" },
  { label: "Careers", path: "/careers" },
]

export default function Footer() {
  return (
    <footer style={{ background: t.bgWhite, borderTop: `0.5px solid ${t.border}`, padding: "60px 80px 0" }}>
      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr 1fr 200px", gap: 40, marginBottom: 40 }}>
        <div>
          <Link to="/">
            <div style={{ border: `1.5px solid ${t.border}`, borderRadius: 6, padding: "6px 14px", fontSize: 13, color: t.blue, fontWeight: 700, letterSpacing: "0.06em", display: "inline-block", marginBottom: 12 }}>TRAFALGAR</div>
          </Link>
          <p style={{ fontSize: 13, color: t.blueMid, lineHeight: 1.6, margin: 0 }}>Bringing the world's finest brands to the region since 1993.</p>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 500, color: t.blue, margin: "0 0 14px" }}>Menu</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {menuLinks.map(l => (
              <Link key={l.label} to={l.path} style={{ fontSize: 13, fontWeight: 400, color: t.blueMid }}>{l.label}</Link>
            ))}
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 500, color: t.blue, margin: "0 0 14px" }}>Other Links</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {["After Sales Support", "Contact Us", "Privacy Policy", "Terms & Conditions"].map(l => (
              <span key={l} style={{ fontSize: 13, fontWeight: 400, color: t.blueMid, cursor: "pointer" }}>{l}</span>
            ))}
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 500, color: t.blue, margin: "0 0 14px" }}>Our Social Media</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["F", "𝕏", "▶", "in", "📷"].map((icon, i) => (
              <div key={i} style={{ width: 28, height: 28, background: t.blue, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#fff", fontWeight: 700, cursor: "pointer" }}>{icon}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ borderTop: `0.5px solid ${t.bgCard}`, padding: "16px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: t.blueMid }}>© Trafalgar 2024. All Rights Reserved.</span>
        <span style={{ fontSize: 11, color: t.blueMid }}>Terms & Conditions · Privacy Policy</span>
        <span style={{ fontSize: 11, color: t.blueMid }}>Made with ❤ by tentwenty</span>
      </div>
    </footer>
  )
}
