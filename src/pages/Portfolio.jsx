import { useState } from "react"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import { t } from "../shared/tokens"
import { IllustrationPlaceholder, LogoBadge } from "../shared/Shared"

const categories = [
  { label: "All",        count: 12 },
  { label: "Watches",    count: 4  },
  { label: "Jewelry",    count: 3  },
  { label: "Fashion",    count: 3  },
  { label: "Technology", count: 2  },
]

const brands = [
  { id: 1,  name: "Patek Philippe",   category: "Watches",    types: ["Timepieces", "Accessories"], storeCount: 3, featured: true  },
  { id: 2,  name: "IWC Schaffhausen", category: "Watches",    types: ["Timepieces"],                storeCount: 2, featured: false },
  { id: 3,  name: "Chopard",          category: "Watches",    types: ["Timepieces", "Jewelry"],     storeCount: 2, featured: false },
  { id: 4,  name: "A. Lange & Söhne", category: "Watches",    types: ["Timepieces"],                storeCount: 1, featured: false },
  { id: 5,  name: "Messika",          category: "Jewelry",    types: ["Fine Jewelry"],              storeCount: 2, featured: true  },
  { id: 6,  name: "Cartier",          category: "Jewelry",    types: ["Jewelry", "Timepieces"],     storeCount: 3, featured: false },
  { id: 7,  name: "Bulgari",          category: "Jewelry",    types: ["Jewelry", "Accessories"],    storeCount: 2, featured: false },
  { id: 8,  name: "Moncler",          category: "Fashion",    types: ["Ready-to-Wear", "Footwear"], storeCount: 2, featured: false },
  { id: 9,  name: "Valentino",        category: "Fashion",    types: ["Ready-to-Wear"],             storeCount: 1, featured: false },
  { id: 10, name: "Balenciaga",       category: "Fashion",    types: ["Ready-to-Wear", "Footwear"], storeCount: 2, featured: false },
  { id: 11, name: "Apple Premium",    category: "Technology", types: ["Devices", "Accessories"],   storeCount: 4, featured: false },
  { id: 12, name: "Bang & Olufsen",   category: "Technology", types: ["Audio", "Accessories"],     storeCount: 2, featured: false },
]

const stats = [
  { number: "50+",  label: "Luxury Brands"           },
  { number: "100+", label: "Stores Across the Region" },
  { number: "4",    label: "Product Categories"        },
  { number: "30+",  label: "Years of Excellence"       },
]

const categoryFeatures = [
  { title: "Watches",    body: "Masterpieces of Swiss and European horology from the world's most revered watch brands." },
  { title: "Jewelry",    body: "Exquisite fine jewelry and high jewelry collections from iconic luxury houses worldwide." },
  { title: "Fashion",    body: "Ready-to-wear, accessories, and footwear from the most celebrated fashion maisons." },
  { title: "Technology", body: "Premium technology and lifestyle products from the world's leading innovation brands." },
]

function InnerPageHero() {
  return (
    <section style={{ background: t.bgPage, padding: "40px 80px 48px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -20, right: 60, opacity: 0.12, pointerEvents: "none" }}>
        <svg width="260" height="260" viewBox="0 0 200 200" fill="none"><ellipse cx="100" cy="100" rx="95" ry="38" stroke="#0038FF" strokeWidth="1.2" opacity="0.4" transform="rotate(-20 100 100)"/><circle cx="100" cy="100" r="68" fill="#E0E9FF" stroke="#0038FF" strokeWidth="1"/></svg>
      </div>
      <p style={{ fontSize: 12, color: t.blueMid, margin: "0 0 16px" }}>
        <span style={{ cursor: "pointer" }}>Home</span>
        <span style={{ margin: "0 8px" }}>/</span>
        <span style={{ fontWeight: 700, color: t.blue }}>Portfolio</span>
      </p>
      <h1 style={{ fontSize: 48, fontWeight: 700, color: t.blue, lineHeight: 1.1, margin: "0 0 16px", maxWidth: 600 }}>Our Portfolio</h1>
      <p style={{ fontSize: 16, color: t.blueMid, margin: "0 0 28px", maxWidth: 520, lineHeight: 1.6 }}>
        Over 50 of the world's most prestigious luxury brands, brought to life across Watches, Jewelry, Fashion, and Technology.
      </p>
      <div style={{ display: "flex", gap: 8 }}>
        {["All Brands", "Watches", "Jewelry", "Fashion", "Technology"].map((tab, i) => (
          <button key={tab} style={{ borderRadius: 50, padding: "7px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", border: `1px solid ${i === 0 ? t.blue : t.border}`, background: i === 0 ? t.blue : "transparent", color: i === 0 ? "#fff" : t.blue }}>{tab}</button>
        ))}
      </div>
    </section>
  )
}

function FeaturedBrand() {
  const brand = brands.find(b => b.featured)
  return (
    <section style={{ background: t.bgWhite, padding: "0 80px 48px" }}>
      <div style={{ background: t.bgCard, borderRadius: 16, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        <IllustrationPlaceholder height={360} borderRadius="16px 0 0 16px" />
        <div style={{ padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 16px" }}>Featured Brand</p>
          <div style={{ marginBottom: 16 }}><LogoBadge /></div>
          <h2 style={{ fontSize: 36, fontWeight: 700, color: t.blue, margin: "0 0 12px", lineHeight: 1.15 }}>{brand.name}</h2>
          <span style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "4px 12px", fontSize: 11, fontWeight: 600, display: "inline-block", marginBottom: 16, alignSelf: "flex-start" }}>{brand.category}</span>
          <p style={{ fontSize: 15, fontWeight: 400, color: t.blue, lineHeight: 1.7, margin: "0 0 20px" }}>
            A name synonymous with horological perfection. Patek Philippe represents the pinnacle of Swiss watchmaking — available exclusively through Trafalgar boutiques across the region.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
            {brand.types.map(type => (
              <span key={type} style={{ background: t.bgWhite, color: t.blueMid, border: `0.5px solid ${t.border}`, borderRadius: 50, padding: "4px 12px", fontSize: 11, fontWeight: 500 }}>{type}</span>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
            <svg width="13" height="13" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span style={{ fontSize: 13, color: t.blueMid }}>{brand.storeCount} stores — view locations</span>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "10px 24px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>Explore Brand</button>
            <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.border}`, borderRadius: 50, padding: "10px 24px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Find a Store</button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ListingSection() {
  const [search,    setSearch]    = useState("")
  const [activecat, setActiveCat] = useState("All")
  const [sortBy,    setSortBy]    = useState("A – Z")
  const [view,      setView]      = useState("grid")

  const filtered = brands.filter(b => {
    const matchSearch = b.name.toLowerCase().includes(search.toLowerCase())
    const matchCat    = activecat === "All" || b.category === activecat
    return matchSearch && matchCat
  })

  return (
    <section style={{ background: t.bgWhite, padding: "0 80px 80px" }}>
      <div style={{ borderTop: `0.5px solid ${t.border}`, paddingTop: 40, marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: 0 }}>All Brands</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", border: `1px solid ${t.border}`, borderRadius: 8, overflow: "hidden" }}>
              {[{ key: "grid", icon: "⊞" }, { key: "list", icon: "≡" }].map(v => (
                <button key={v.key} onClick={() => setView(v.key)} style={{ width: 36, height: 34, border: "none", background: view === v.key ? t.blue : "transparent", color: view === v.key ? "#fff" : t.blue, fontSize: 14, cursor: "pointer" }}>{v.icon}</button>
              ))}
            </div>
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
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search brands…" style={{ border: "none", outline: "none", fontSize: 13, color: t.blue, background: "transparent", width: "100%", fontFamily: "Roboto, sans-serif" }} />
          </div>
          <div style={{ position: "relative" }}>
            <select value={activecat} onChange={e => setActiveCat(e.target.value)} style={{ appearance: "none", border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 32px 9px 14px", fontSize: 13, color: t.blue, background: t.bgWhite, cursor: "pointer", outline: "none", minWidth: 150, fontFamily: "Roboto, sans-serif" }}>
              {categories.map(c => <option key={c.label}>{c.label}</option>)}
            </select>
            <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24" style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><path d="M6 9l6 6 6-6"/></svg>
          </div>
          <div style={{ position: "relative" }}>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ appearance: "none", border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 32px 9px 14px", fontSize: 13, color: t.blue, background: t.bgWhite, cursor: "pointer", outline: "none", minWidth: 130, fontFamily: "Roboto, sans-serif" }}>
              {["A – Z", "Z – A", "Category"].map(s => <option key={s}>{s}</option>)}
            </select>
            <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24" style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><path d="M6 9l6 6 6-6"/></svg>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {categories.map(cat => (
            <button key={cat.label} onClick={() => setActiveCat(cat.label)} style={{ borderRadius: 50, padding: "6px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer", border: `1px solid ${activecat === cat.label ? t.blue : t.border}`, background: activecat === cat.label ? t.blue : "transparent", color: activecat === cat.label ? "#fff" : t.blue, display: "flex", alignItems: "center", gap: 6 }}>
              {cat.label}
              <span style={{ background: activecat === cat.label ? "rgba(255,255,255,0.25)" : t.bgCard, borderRadius: 99, padding: "0 6px", fontSize: 10, fontWeight: 700, color: activecat === cat.label ? "#fff" : t.blue }}>{cat.count}</span>
            </button>
          ))}
        </div>
      </div>
      {filtered.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {filtered.map(brand => (
            <div key={brand.id} style={{ borderRadius: 12, border: `0.5px solid ${t.border}`, overflow: "hidden", background: t.bgWhite, cursor: "pointer" }}>
              <div style={{ position: "relative" }}>
                <IllustrationPlaceholder height={200} borderRadius="12px 12px 0 0" />
                <div style={{ position: "absolute", top: 12, right: 12 }}><LogoBadge /></div>
                <div style={{ position: "absolute", top: 12, left: 12, background: t.blue, color: "#fff", borderRadius: 50, padding: "3px 10px", fontSize: 10, fontWeight: 600 }}>{brand.category}</div>
              </div>
              <div style={{ padding: 20 }}>
                <p style={{ fontSize: 18, fontWeight: 700, color: t.blue, margin: "0 0 8px" }}>{brand.name}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                  {brand.types.map(type => (
                    <span key={type} style={{ background: t.bgCard, color: t.blueMid, border: `0.5px solid ${t.border}`, borderRadius: 50, padding: "3px 10px", fontSize: 11, fontWeight: 500 }}>{type}</span>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `0.5px solid ${t.border}`, paddingTop: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <span style={{ fontSize: 11, color: t.blueMid }}>{brand.storeCount} {brand.storeCount === 1 ? "store" : "stores"}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 500, color: t.blue, cursor: "pointer" }}>Explore Brand ›</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <p style={{ fontSize: 15, color: t.blueMid }}>No brands match your search. Try adjusting your filters.</p>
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

function StatsBar() {
  return (
    <section style={{ background: t.bgCard, padding: "48px 80px", display: "flex" }}>
      {stats.map((s, i) => (
        <div key={s.label} style={{ flex: 1, textAlign: "center", borderRight: i < stats.length - 1 ? `1px solid ${t.border}` : "none", padding: "0 24px" }}>
          <div style={{ fontSize: 72, fontWeight: 700, color: t.blue, lineHeight: 1 }}>{s.number}</div>
          <div style={{ fontSize: 13, fontWeight: 400, color: t.blueMid, marginTop: 8 }}>{s.label}</div>
        </div>
      ))}
    </section>
  )
}

function CategoryFeatures() {
  return (
    <section style={{ background: t.bgPage, padding: "64px 80px" }}>
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Browse by Category</p>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: t.blue, margin: 0 }}>Four Worlds of Luxury</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {categoryFeatures.map(cat => (
          <div key={cat.title} style={{ background: t.bgCard, borderRadius: 12, padding: 24, cursor: "pointer" }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: t.bgWhite, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <svg width="20" height="20" fill="none" stroke={t.blue} strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
            </div>
            <p style={{ fontSize: 15, fontWeight: 700, color: t.blue, margin: "0 0 8px" }}>{cat.title}</p>
            <p style={{ fontSize: 13, color: t.blueMid, margin: "0 0 16px", lineHeight: 1.6 }}>{cat.body}</p>
            <span style={{ fontSize: 13, fontWeight: 500, color: t.blue, cursor: "pointer" }}>View Brands ›</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function PartnerCTA() {
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ background: t.bgCard, borderRadius: 16, padding: "48px 64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48 }}>
        <div style={{ maxWidth: 480 }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Brand Partnerships</p>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: "0 0 16px", lineHeight: 1.2 }}>Bring Your Brand to the Region</h2>
          <p style={{ fontSize: 14, fontWeight: 400, color: t.blue, margin: "0 0 28px", lineHeight: 1.65 }}>
            We partner with the world's most prestigious brands to deliver exceptional luxury retail experiences across the UAE and the wider region. If you're looking for a trusted distribution and retail partner, we'd love to hear from you.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "12px 28px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>Get in Touch</button>
            <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.border}`, borderRadius: 50, padding: "12px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Learn More</button>
          </div>
        </div>
        <div style={{ width: 280, flexShrink: 0 }}>
          <IllustrationPlaceholder height={200} borderRadius={12} />
        </div>
      </div>
    </section>
  )
}

export default function Portfolio() {
  return (
    <div style={{ fontFamily: "'Roboto', sans-serif", background: "#FFFFFF", color: "#0038FF", minHeight: "100vh" }}>
      <Nav />
      <InnerPageHero />
      <FeaturedBrand />
      <ListingSection />
      <CategoryFeatures />
      <StatsBar />
      <PartnerCTA />
      <Footer />
    </div>
  )
}
