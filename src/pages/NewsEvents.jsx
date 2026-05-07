import { useState } from "react"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import { t } from "../shared/tokens"
import { Img } from "../shared/Shared"

const locations = ["All Locations", "Dubai", "Abu Dhabi", "Riyadh", "Doha", "Kuwait City"]

const allItems = [
  { id: 1, type: "News",  tag: "Brand News",    title: "Trafalgar Opens New Flagship Boutique in Dubai Mall",            date: "12 March 2024",  location: "Dubai",     body: "Our newest multi-brand destination brings over 20 luxury brands under one roof in the heart of Dubai, setting a new benchmark for luxury retail in the region.",                                                featured: true  },
  { id: 2, type: "Event", tag: "Annual Summit",  title: "Time Vallée Annual Watch Summit — Spring Edition",              date: "22 March 2024",  location: "Dubai",     body: "Industry leaders gather for our annual celebration of fine horology, featuring exclusive previews of new collections and meet-the-maker sessions.",                                                                    featured: true  },
  { id: 3, type: "News",  tag: "Partnership",    title: "Trafalgar Announces Three New Global Brand Partnerships",       date: "28 February 2024", location: "Abu Dhabi", body: "We are proud to welcome three new world-class brands to the Trafalgar portfolio, expanding our offering across Watches, Fashion, and Technology.",                                                                featured: false },
  { id: 4, type: "Event", tag: "Launch Event",   title: "La Maison Du Luxe Spring Collection Preview Evening",           date: "18 March 2024",  location: "Abu Dhabi", body: "Join us for an exclusive preview evening showcasing the most anticipated Spring collections from our curated portfolio of luxury houses.",                                                                              featured: false },
  { id: 5, type: "News",  tag: "Corporate",      title: "Trafalgar Named Top Luxury Retailer in the GCC for 2024",      date: "14 February 2024", location: "Dubai",   body: "For the second consecutive year, Trafalgar has been recognised as the leading luxury retail group in the GCC by the Gulf Business Awards.",                                                                          featured: false },
  { id: 6, type: "Event", tag: "Brand Event",    title: "Chopard High Jewelry Presentation — Private Viewing",          date: "10 March 2024",  location: "Dubai",     body: "An intimate private viewing of Chopard's extraordinary High Jewelry collection, available by invitation to our most valued clients.",                                                                                    featured: false },
  { id: 7, type: "News",  tag: "Sustainability", title: "Trafalgar Launches New Sustainable Retail Initiative",         date: "5 February 2024", location: "Dubai",    body: "Our latest CSR programme introduces sustainable store design and carbon-neutral operations across 15 flagship locations by end of 2025.",                                                                                featured: false },
  { id: 8, type: "Event", tag: "Pop-Up",         title: "Moncler Genius Pop-Up Experience at Mall of the Emirates",     date: "1–15 March 2024", location: "Dubai",    body: "Experience the Moncler Genius universe in an immersive pop-up installation, featuring limited-edition pieces and exclusive in-store activations.",                                                                      featured: false },
  { id: 9, type: "News",  tag: "Careers",        title: "Trafalgar Expands Leadership Team with Three Senior Appointments", date: "20 January 2024", location: "Riyadh", body: "We are delighted to announce three senior appointments across Commercial, Marketing, and Operations as we continue our regional growth strategy.",                                                                  featured: false },
]

const tagBg    = { "Brand News": t.bgCard, "Partnership": t.blueDark, "Corporate": t.bgSubtle, "Sustainability": t.bgSubtle, "Annual Summit": t.blue, "Launch Event": t.blue, "Brand Event": t.bgCard, "Pop-Up": t.bgSubtle, "Careers": t.bgSubtle }
const tagColor = { "Brand News": t.blue,  "Partnership": "#fff",     "Corporate": t.blueMid, "Sustainability": t.blueMid,  "Annual Summit": "#fff",  "Launch Event": "#fff",  "Brand Event": t.blue, "Pop-Up": t.blueMid,   "Careers": t.blueMid  }

const TagPill = ({ label }) => (
  <span style={{ background: tagBg[label] || t.bgCard, color: tagColor[label] || t.blue, borderRadius: 50, padding: "3px 12px", fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>{label}</span>
)

const TypeBadge = ({ type }) => (
  <span style={{ background: type === "Event" ? t.blue : t.bgSubtle, color: type === "Event" ? "#fff" : t.blueMid, borderRadius: 4, padding: "2px 8px", fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>{type}</span>
)

function InnerPageHero() {
  return (
    <section style={{ background: t.bgPage, padding: "40px 80px 48px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 80, opacity: 0.13, pointerEvents: "none", width: 220, borderRadius: 12, overflow: "hidden" }}>
        <Img height={180} borderRadius={0} />
      </div>
      <p style={{ fontSize: 12, color: t.blueMid, margin: "0 0 16px" }}>
        <span style={{ cursor: "pointer" }}>Home</span>
        <span style={{ margin: "0 8px" }}>/</span>
        <span style={{ fontWeight: 700, color: t.blue }}>News & Events</span>
      </p>
      <h1 style={{ fontSize: 48, fontWeight: 700, color: t.blue, lineHeight: 1.1, margin: "0 0 16px", maxWidth: 600 }}>News & Events</h1>
      <p style={{ fontSize: 16, color: t.blueMid, margin: 0, maxWidth: 520, lineHeight: 1.6 }}>
        Stay up to date with the latest news, brand launches, and exclusive events from across the Trafalgar world.
      </p>
    </section>
  )
}

function FeaturedSection() {
  const featured = allItems.filter(i => i.featured).slice(0, 2)
  return (
    <section style={{ background: t.bgWhite, padding: "0 80px 48px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {featured.map(item => (
          <div key={item.id} style={{ borderRadius: 16, border: `0.5px solid ${t.border}`, overflow: "hidden", cursor: "pointer", background: t.bgWhite }}>
            <Img height={280} borderRadius="16px 16px 0 0" />
            <div style={{ padding: "24px 28px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <TypeBadge type={item.type} />
                <TagPill label={item.tag} />
                <span style={{ fontSize: 11, color: t.blueMid, marginLeft: "auto" }}>{item.date}</span>
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: t.blue, margin: "0 0 10px", lineHeight: 1.3 }}>{item.title}</h2>
              <p style={{ fontSize: 14, fontWeight: 400, color: t.blue, lineHeight: 1.65, margin: "0 0 16px" }}>{item.body}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `0.5px solid ${t.border}`, paddingTop: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <svg width="12" height="12" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span style={{ fontSize: 12, color: t.blueMid }}>{item.location}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: t.blue, cursor: "pointer" }}>
                  {item.type === "Event" ? "Register Now ›" : "Read More ›"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ListingSection() {
  const [search,     setSearch]     = useState("")
  const [activeType, setActiveType] = useState("All")
  const [activeLoc,  setActiveLoc]  = useState("All Locations")
  const [sortBy,     setSortBy]     = useState("Latest")

  const typeFilters = [
    { label: "All",    count: allItems.length },
    { label: "News",   count: allItems.filter(i => i.type === "News").length },
    { label: "Events", count: allItems.filter(i => i.type === "Event").length },
  ]

  const filtered = allItems.filter(item => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase()) || item.body.toLowerCase().includes(search.toLowerCase())
    const matchType   = activeType === "All" || item.type === activeType || (activeType === "Events" && item.type === "Event")
    const matchLoc    = activeLoc  === "All Locations" || item.location === activeLoc
    return matchSearch && matchType && matchLoc
  })

  return (
    <section style={{ background: t.bgWhite, padding: "0 80px 80px" }}>
      <div style={{ borderTop: `0.5px solid ${t.border}`, paddingTop: 40, marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: 0 }}>All News & Events</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {[0, 1].map(i => (
              <div key={i} style={{ width: 36, height: 36, borderRadius: "50%", border: i === 0 ? `1.5px solid ${t.border}` : "none", background: i === 1 ? t.blue : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <svg width="12" height="12" fill="none" stroke={i === 1 ? "#fff" : t.blue} strokeWidth="2" viewBox="0 0 24 24">
                  {i === 0 ? <path d="M15 18l-6-6 6-6"/> : <path d="M9 18l6-6-6-6"/>}
                </svg>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 16px", background: t.bgWhite, flex: "1 1 220px", maxWidth: 300 }}>
            <svg width="13" height="13" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search news and events…" style={{ border: "none", outline: "none", fontSize: 13, color: t.blue, background: "transparent", width: "100%", fontFamily: "Roboto, sans-serif" }} />
          </div>
          <div style={{ position: "relative" }}>
            <select value={activeLoc} onChange={e => setActiveLoc(e.target.value)} style={{ appearance: "none", border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 32px 9px 14px", fontSize: 13, color: t.blue, background: t.bgWhite, cursor: "pointer", outline: "none", minWidth: 160, fontFamily: "Roboto, sans-serif" }}>
              {locations.map(l => <option key={l}>{l}</option>)}
            </select>
            <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24" style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><path d="M6 9l6 6 6-6"/></svg>
          </div>
          <div style={{ position: "relative" }}>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ appearance: "none", border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 32px 9px 14px", fontSize: 13, color: t.blue, background: t.bgWhite, cursor: "pointer", outline: "none", minWidth: 130, fontFamily: "Roboto, sans-serif" }}>
              {["Latest", "Oldest", "A – Z"].map(s => <option key={s}>{s}</option>)}
            </select>
            <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24" style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><path d="M6 9l6 6 6-6"/></svg>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {typeFilters.map(f => (
            <button key={f.label} onClick={() => setActiveType(f.label)} style={{ borderRadius: 50, padding: "6px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer", border: `1px solid ${activeType === f.label ? t.blue : t.border}`, background: activeType === f.label ? t.blue : "transparent", color: activeType === f.label ? "#fff" : t.blue, display: "flex", alignItems: "center", gap: 6 }}>
              {f.label}
              <span style={{ background: activeType === f.label ? "rgba(255,255,255,0.25)" : t.bgCard, borderRadius: 99, padding: "0 6px", fontSize: 10, fontWeight: 700, color: activeType === f.label ? "#fff" : t.blue }}>{f.count}</span>
            </button>
          ))}
        </div>
      </div>
      {filtered.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {filtered.map(item => (
            <div key={item.id} style={{ borderRadius: 12, border: `0.5px solid ${t.border}`, overflow: "hidden", background: t.bgWhite, cursor: "pointer" }}>
              <Img height={200} borderRadius="12px 12px 0 0" />
              <div style={{ padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <TypeBadge type={item.type} />
                  <TagPill label={item.tag} />
                </div>
                <p style={{ fontSize: 18, fontWeight: 700, color: t.blue, margin: "0 0 8px", lineHeight: 1.3 }}>{item.title}</p>
                <p style={{ fontSize: 14, fontWeight: 400, color: t.blue, margin: "0 0 16px", lineHeight: 1.55 }}>{item.body}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `0.5px solid ${t.border}`, paddingTop: 12 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      <span style={{ fontSize: 11, color: t.blueMid }}>{item.date}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      <span style={{ fontSize: 11, color: t.blueMid }}>{item.location}</span>
                    </div>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 500, color: t.blue, cursor: "pointer" }}>
                    {item.type === "Event" ? "Register ›" : "Read More ›"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <p style={{ fontSize: 15, color: t.blueMid }}>No results found. Try adjusting your filters.</p>
        </div>
      )}
      {filtered.length > 0 && (
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.blue}`, borderRadius: 50, padding: "12px 36px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Load More</button>
        </div>
      )}
    </section>
  )
}

function NewsletterCTA() {
  return (
    <section style={{ background: t.bgPage, padding: "0 80px 80px" }}>
      <div style={{ background: t.bgCard, borderRadius: 16, padding: "48px 64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48 }}>
        <div style={{ maxWidth: 480 }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Stay Informed</p>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: "0 0 12px", lineHeight: 1.2 }}>Never Miss a Moment</h2>
          <p style={{ fontSize: 15, color: t.blue, margin: "0 0 24px", lineHeight: 1.65 }}>
            Subscribe to the Trafalgar newsletter and be the first to hear about brand launches, exclusive events, and the latest luxury news from across the region.
          </p>
          <div style={{ display: "flex", gap: 0, border: `1px solid ${t.border}`, borderRadius: 50, overflow: "hidden", background: t.bgWhite, maxWidth: 400 }}>
            <input placeholder="Your email address" style={{ flex: 1, border: "none", outline: "none", padding: "12px 20px", fontSize: 13, color: t.blue, background: "transparent" }} />
            <button style={{ background: t.blue, color: "#fff", border: "none", borderRadius: "0 50px 50px 0", padding: "12px 24px", fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>Subscribe</button>
          </div>
        </div>
        <div style={{ width: 280, flexShrink: 0 }}>
          <Img height={200} borderRadius={12} />
        </div>
      </div>
    </section>
  )
}

export default function NewsEvents() {
  return (
    <div style={{ fontFamily: "'Roboto', sans-serif", background: t.bgWhite, color: t.blue, minHeight: "100vh" }}>
      <Nav />
      <InnerPageHero />
      <FeaturedSection />
      <ListingSection />
      <NewsletterCTA />
      <Footer />
    </div>
  )
}
