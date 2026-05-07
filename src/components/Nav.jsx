import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { t } from "../shared/tokens"

const navLinks = [
  { label: "About Us",      path: "/about" },
  { label: "Portfolio",     path: "/portfolio" },
  { label: "Concepts",      path: "/concepts" },
  { label: "Store Locator", path: "/store-locator" },
  { label: "News & Events", path: "/news-events" },
  { label: "Careers",       path: "/careers" },
]

export default function Nav() {
  const location = useLocation()
  const [hovered, setHovered] = useState(null)

  return (
    <nav style={{ height: 72, background: "#FFFFFF", borderBottom: `0.5px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 80px" }}>
      <Link to="/" style={{ textDecoration: "none" }}>
        <div style={{ width: 140, height: 36, border: `1.5px solid ${t.border}`, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: t.blue, letterSpacing: "0.08em" }}>TRAFALGAR</span>
        </div>
      </Link>

      <div style={{ display: "flex", gap: 32 }}>
        {navLinks.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.label}
              to={item.path}
              onMouseEnter={() => setHovered(item.label)}
              onMouseLeave={() => setHovered(null)}
              style={{
                fontSize: 14,
                fontWeight: isActive || hovered === item.label ? 600 : 500,
                color: t.blue,
                textDecoration: "none",
                borderBottom: isActive || hovered === item.label ? `2px solid ${t.blue}` : "2px solid transparent",
                paddingBottom: 2,
                transition: "all 0.15s ease",
              }}
            >
              {item.label}
            </Link>
          )
        })}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <span style={{ fontSize: 12, color: t.blueMid, cursor: "pointer" }}>ENG / AR</span>
        <svg width="18" height="18" fill="none" stroke={t.blue} strokeWidth="1.5" viewBox="0 0 24 24" style={{ cursor: "pointer" }}>
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <div style={{ background: t.blue, color: "#FFFFFF", borderRadius: 20, padding: "8px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
          Contact Us
        </div>
      </div>
    </nav>
  )
}
