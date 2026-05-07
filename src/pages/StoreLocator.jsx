import { useState } from "react"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import { t } from "../shared/tokens"
import { IllustrationPlaceholder, Img } from "../shared/Shared"

const countries = ["All Countries", "UAE", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman"]
const cities    = ["All Cities", "Dubai", "Abu Dhabi", "Riyadh", "Doha", "Kuwait City", "Muscat"]
const brandOpts = ["All Brands", "Patek Philippe", "Chopard", "IWC", "Messika", "Moncler", "Apple Premium"]
const catOpts   = ["All Categories", "Watches", "Jewelry", "Fashion", "Technology"]

const stores = [
  { id: 1, name: "Trafalgar — Dubai Mall",             concept: "Trafalgar",   category: "Multi-Brand",    address: "Dubai Mall, Ground Floor, Downtown Dubai",          city: "Dubai",       country: "UAE",          hours: "10:00 – 22:00", phone: "+971 4 324 5600", brands: ["Patek Philippe", "Chopard", "Messika"], x: 52, y: 42 },
  { id: 2, name: "Time Vallée — Mall of the Emirates", concept: "Time Vallée", category: "Watches",        address: "Mall of the Emirates, Level 2, Al Barsha",         city: "Dubai",       country: "UAE",          hours: "10:00 – 22:00", phone: "+971 4 340 5811", brands: ["IWC", "Patek Philippe"],              x: 36, y: 55 },
  { id: 3, name: "La Maison Du Luxe — DIFC",           concept: "La Maison",  category: "Curated Luxury", address: "Gate Village, Building 3, DIFC, Dubai",             city: "Dubai",       country: "UAE",          hours: "10:00 – 20:00", phone: "+971 4 425 8800", brands: ["Cartier", "Bulgari"],                 x: 62, y: 38 },
  { id: 4, name: "Trafalgar — Yas Mall",               concept: "Trafalgar",   category: "Multi-Brand",    address: "Yas Mall, Level 1, Yas Island, Abu Dhabi",         city: "Abu Dhabi",   country: "UAE",          hours: "10:00 – 22:00", phone: "+971 2 565 0100", brands: ["Moncler", "Apple Premium"],           x: 28, y: 70 },
  { id: 5, name: "Options — Mall of Qatar",            concept: "Options",     category: "Fashion",        address: "Mall of Qatar, Level 1, Al Rayyan, Doha",          city: "Doha",        country: "Qatar",        hours: "10:00 – 22:00", phone: "+974 4483 8000", brands: ["Moncler", "Balenciaga"],              x: 74, y: 62 },
  { id: 6, name: "Gait — The Avenues",                 concept: "Gait",        category: "Footwear",       address: "The Avenues, Phase 4, Hawalli, Kuwait City",       city: "Kuwait City", country: "Kuwait",       hours: "10:00 – 22:00", phone: "+965 1826 000",  brands: ["Valentino", "Balenciaga"],            x: 42, y: 28 },
  { id: 7, name: "Time Vallée — Kingdom Centre",       concept: "Time Vallée", category: "Watches",        address: "Kingdom Centre, Level 2, Riyadh",                  city: "Riyadh",      country: "Saudi Arabia", hours: "10:00 – 22:00", phone: "+966 11 211 2222", brands: ["IWC", "Chopard"],                    x: 20, y: 48 },
]

const stats = [
  { number: "100+", label: "Store Locations"          },
  { number: "6",    label: "Countries"                 },
  { number: "15+",  label: "Cities Across the Region"  },
  { number: "6",    label: "Concept Store Types"       },
]

const Dropdown = ({ value, set, opts, minWidth = 130 }) => (
  <div style={{ position: "relative" }}>
    <select value={value} onChange={e => set(e.target.value)} style={{ appearance: "none", border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 30px 9px 12px", fontSize: 13, color: t.blue, background: t.bgWhite, cursor: "pointer", outline: "none", minWidth, fontFamily: "Roboto, sans-serif" }}>
      {opts.map(o => <option key={o}>{o}</option>)}
    </select>
    <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24" style={{ position: "absolute", right: 9, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><path d="M6 9l6 6 6-6"/></svg>
  </div>
)

const MapPin = ({ store, active, onClick }) => (
  <div onClick={onClick} style={{ position: "absolute", left: `${store.x}%`, top: `${store.y}%`, transform: "translate(-50%,-100%)", cursor: "pointer", zIndex: active ? 10 : 5 }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ background: active ? t.blue : t.bgWhite, border: `2px solid ${t.blue}`, borderRadius: 8, padding: "3px 8px", fontSize: 10, fontWeight: 700, color: active ? "#fff" : t.blue, whiteSpace: "nowrap", boxShadow: active ? "0 4px 12px rgba(0,56,255,0.3)" : "0 2px 6px rgba(0,56,255,0.12)" }}>{store.concept}</div>
      <div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: `6px solid ${t.blue}` }} />
    </div>
  </div>
)

function InnerPageHero() {
  return (
    <section style={{ background: t.bgPage, padding: "40px 80px 48px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -20, right: 60, opacity: 0.12, pointerEvents: "none" }}>
        <svg width="260" height="260" viewBox="0 0 200 200" fill="none"><ellipse cx="100" cy="100" rx="95" ry="38" stroke="#0038FF" strokeWidth="1.2" opacity="0.4" transform="rotate(-20 100 100)"/><circle cx="100" cy="100" r="68" fill="#E0E9FF" stroke="#0038FF" strokeWidth="1"/></svg>
      </div>
      <p style={{ fontSize: 12, color: t.blueMid, margin: "0 0 16px" }}>
        <span style={{ cursor: "pointer" }}>Home</span>
        <span style={{ margin: "0 8px" }}>/</span>
        <span style={{ fontWeight: 700, color: t.blue }}>Store Locator</span>
      </p>
      <h1 style={{ fontSize: 48, fontWeight: 700, color: t.blue, lineHeight: 1.1, margin: "0 0 16px", maxWidth: 580 }}>Find a Trafalgar Store</h1>
      <p style={{ fontSize: 16, color: t.blueMid, margin: "0 0 28px", maxWidth: 520, lineHeight: 1.6 }}>
        With over 100 locations across the region, a world-class luxury shopping experience is never far away.
      </p>
      <div style={{ display: "flex", gap: 8 }}>
        {["Map View", "List View"].map((tab, i) => (
          <button key={tab} style={{ borderRadius: 50, padding: "7px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", border: `1px solid ${i === 0 ? t.blue : t.border}`, background: i === 0 ? t.blue : "transparent", color: i === 0 ? "#fff" : t.blue }}>{tab}</button>
        ))}
      </div>
    </section>
  )
}

function MapView() {
  const [active,   setActive]  = useState(stores[0])
  const [search,   setSearch]  = useState("")
  const [country,  setCountry] = useState("All Countries")
  const [city,     setCity]    = useState("All Cities")
  const [brand,    setBrand]   = useState("All Brands")
  const [cat,      setCat]     = useState("All Categories")

  const filtered = stores.filter(s => {
    const ms   = s.name.toLowerCase().includes(search.toLowerCase()) || s.city.toLowerCase().includes(search.toLowerCase())
    const mc   = country === "All Countries" || s.country === country
    const mci  = city    === "All Cities"    || s.city    === city
    const mb   = brand   === "All Brands"    || s.brands.includes(brand)
    const mcat = cat     === "All Categories" || s.category === cat
    return ms && mc && mci && mb && mcat
  })

  return (
    <section style={{ background: t.bgWhite }}>
      <div style={{ padding: "20px 80px", borderBottom: `0.5px solid ${t.border}`, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 14px", background: t.bgWhite, flex: "1 1 200px", maxWidth: 280 }}>
          <svg width="13" height="13" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search city or store name…" style={{ border: "none", outline: "none", fontSize: 13, color: t.blue, background: "transparent", width: "100%", fontFamily: "Roboto, sans-serif" }} />
        </div>
        <Dropdown value={country} set={setCountry} opts={countries} minWidth={140} />
        <Dropdown value={city}    set={setCity}    opts={cities}    minWidth={120} />
        <Dropdown value={brand}   set={setBrand}   opts={brandOpts} minWidth={150} />
        <Dropdown value={cat}     set={setCat}     opts={catOpts}   minWidth={150} />
        <button style={{ display: "flex", alignItems: "center", gap: 6, border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 14px", fontSize: 13, color: t.blue, background: "transparent", cursor: "pointer", whiteSpace: "nowrap", fontFamily: "Roboto, sans-serif" }}>
          <svg width="13" height="13" fill="none" stroke={t.blue} strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>
          Nearby Me
        </button>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["All", "Trafalgar", "Time Vallée", "La Maison", "Options", "Gait"].map((c, i) => (
            <button key={c} style={{ borderRadius: 50, padding: "5px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer", border: `1px solid ${i === 0 ? t.blue : t.border}`, background: i === 0 ? t.blue : "transparent", color: i === 0 ? "#fff" : t.blue, whiteSpace: "nowrap" }}>{c}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", height: 620 }}>
        <div style={{ width: 320, flexShrink: 0, borderRight: `0.5px solid ${t.border}`, overflowY: "auto", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "10px 16px", borderBottom: `0.5px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12, color: t.blueMid }}>{filtered.length} stores found</span>
            <button style={{ fontSize: 11, color: t.blue, background: "none", border: "none", cursor: "pointer", fontFamily: "Roboto, sans-serif" }}>Sort ▾</button>
          </div>
          {filtered.map(store => (
            <div key={store.id} onClick={() => setActive(store)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderBottom: `0.5px solid ${t.border}`, cursor: "pointer", background: active?.id === store.id ? t.bgPage : t.bgWhite, borderLeft: `3px solid ${active?.id === store.id ? t.blue : "transparent"}` }}>
              <div style={{ width: 80, height: 60, borderRadius: 8, flexShrink: 0, overflow: "hidden" }}>
                <Img height={60} borderRadius={0} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 15, fontWeight: 700, color: t.blue, margin: "0 0 3px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{store.name}</p>
                <p style={{ fontSize: 13, color: t.blueMid, margin: "0 0 2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{store.address}</p>
                <p style={{ fontSize: 11, color: t.blueMid, margin: 0 }}>{store.hours}</p>
              </div>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: active?.id === store.id ? t.blue : t.bgCard, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="12" height="12" fill="none" stroke={active?.id === store.id ? "#fff" : t.blue} strokeWidth="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: "40px 16px", textAlign: "center" }}>
              <p style={{ fontSize: 14, color: t.blueMid }}>No stores match your filters.</p>
            </div>
          )}
        </div>

        <div style={{ flex: 1, position: "relative", background: t.bgPage, overflow: "hidden" }}>
          <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <defs>
              <pattern id="grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke={t.border} strokeWidth="0.5" opacity="0.6"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={t.bgPage}/>
            <rect width="100%" height="100%" fill="url(#grid)"/>
            <line x1="0" y1="30%" x2="100%" y2="30%" stroke={t.bgWhite} strokeWidth="8" opacity="0.8"/>
            <line x1="0" y1="60%" x2="100%" y2="60%" stroke={t.bgWhite} strokeWidth="5" opacity="0.7"/>
            <line x1="25%" y1="0" x2="25%" y2="100%" stroke={t.bgWhite} strokeWidth="8" opacity="0.8"/>
            <line x1="65%" y1="0" x2="65%" y2="100%" stroke={t.bgWhite} strokeWidth="5" opacity="0.7"/>
            <line x1="45%" y1="0" x2="55%" y2="100%" stroke={t.bgWhite} strokeWidth="3" opacity="0.5"/>
            <line x1="0" y1="80%" x2="45%" y2="45%" stroke={t.bgWhite} strokeWidth="3" opacity="0.5"/>
            <ellipse cx="78%" cy="76%" rx="15%" ry="10%" fill={t.bgCard} opacity="0.5"/>
            <text x="78%" y="76%" textAnchor="middle" dominantBaseline="middle" fontSize="11" fill={t.blueMid} fontFamily="Roboto, sans-serif">Arabian Gulf</text>
            <text x="12" y="600" fontSize="10" fill={t.border} fontFamily="Roboto, sans-serif">Map data © Google Maps</text>
          </svg>
          {filtered.map(store => (
            <MapPin key={store.id} store={store} active={active?.id === store.id} onClick={() => setActive(store)} />
          ))}
          {active && (
            <div style={{ position: "absolute", bottom: 20, right: 20, background: t.bgWhite, borderRadius: 12, border: `0.5px solid ${t.border}`, boxShadow: "0 8px 24px rgba(0,56,255,0.12)", width: 280, overflow: "hidden", zIndex: 20 }}>
              <IllustrationPlaceholder height={140} borderRadius="12px 12px 0 0" />
              <div style={{ padding: 16 }}>
                <span style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "2px 10px", fontSize: 10, fontWeight: 600 }}>{active.concept}</span>
                <p style={{ fontSize: 15, fontWeight: 700, color: t.blue, margin: "8px 0 4px", lineHeight: 1.3 }}>{active.name}</p>
                <p style={{ fontSize: 13, color: t.blueMid, margin: "0 0 3px" }}>{active.address}</p>
                <p style={{ fontSize: 12, color: t.blueMid, margin: "0 0 12px" }}>Hours: {active.hours}</p>
                <div style={{ display: "flex", gap: 8, borderTop: `0.5px solid ${t.border}`, paddingTop: 12 }}>
                  <button style={{ flex: 1, background: t.blue, color: "#fff", border: "none", borderRadius: 8, padding: "8px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Get Directions</button>
                  <button style={{ flex: 1, background: "transparent", color: t.blue, border: `0.5px solid ${t.border}`, borderRadius: 8, padding: "8px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Store Details ›</button>
                </div>
              </div>
              <button onClick={() => setActive(null)} style={{ position: "absolute", top: 8, right: 8, width: 24, height: 24, borderRadius: "50%", background: t.bgWhite, border: `0.5px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <svg width="10" height="10" fill="none" stroke={t.blueMid} strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
          )}
          <div style={{ position: "absolute", top: 16, right: 16, display: "flex", flexDirection: "column", gap: 4 }}>
            {["+", "−"].map(z => (
              <button key={z} style={{ width: 32, height: 32, background: t.bgWhite, border: `0.5px solid ${t.border}`, borderRadius: 6, fontSize: 16, fontWeight: 500, color: t.blue, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>{z}</button>
            ))}
          </div>
          <button style={{ position: "absolute", top: 16, left: 16, width: 32, height: 32, background: t.bgWhite, border: `0.5px solid ${t.border}`, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <svg width="14" height="14" fill="none" stroke={t.blue} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
          </button>
        </div>
      </div>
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

function StoreGrid() {
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 10px" }}>All Locations</p>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: 0 }}>Browse All Stores</h2>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {[0, 1].map(i => (
            <div key={i} style={{ width: 36, height: 36, borderRadius: "50%", border: i === 0 ? `1.5px solid ${t.border}` : "none", background: i === 1 ? t.blue : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <svg width="12" height="12" fill="none" stroke={i === 1 ? "#fff" : t.blue} strokeWidth="2" viewBox="0 0 24 24">
                {i === 0 ? <path d="M15 18l-6-6 6-6"/> : <path d="M9 18l6-6-6-6"/>}
              </svg>
            </div>
          ))}
          <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "8px 20px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer", marginLeft: 4 }}>View on Map</button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
        {stores.map(store => (
          <div key={store.id} style={{ borderRadius: 12, border: `0.5px solid ${t.border}`, overflow: "hidden", background: t.bgWhite, cursor: "pointer" }}>
            <div style={{ position: "relative" }}>
              <IllustrationPlaceholder height={180} borderRadius="12px 12px 0 0" />
              <div style={{ position: "absolute", top: 12, left: 12, background: t.blue, color: "#fff", borderRadius: 50, padding: "3px 10px", fontSize: 10, fontWeight: 600 }}>{store.concept}</div>
            </div>
            <div style={{ padding: 20 }}>
              <p style={{ fontSize: 18, fontWeight: 700, color: t.blue, margin: "0 0 6px", lineHeight: 1.3 }}>{store.name}</p>
              <p style={{ fontSize: 14, fontWeight: 400, color: t.blue, margin: "0 0 10px", lineHeight: 1.5 }}>{store.address}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span style={{ fontSize: 11, color: t.blueMid }}>{store.hours}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.45 19.45 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <span style={{ fontSize: 11, color: t.blueMid }}>{store.phone}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                {store.brands.map(b => (
                  <span key={b} style={{ background: t.bgCard, color: t.blueMid, border: `0.5px solid ${t.border}`, borderRadius: 50, padding: "3px 10px", fontSize: 10, fontWeight: 500 }}>{b}</span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, borderTop: `0.5px solid ${t.border}`, paddingTop: 12 }}>
                <button style={{ flex: 1, background: t.blue, color: "#fff", border: "none", borderRadius: 8, padding: "8px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Get Directions</button>
                <button style={{ flex: 1, background: "transparent", color: t.blue, border: `0.5px solid ${t.border}`, borderRadius: 8, padding: "8px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Store Details ›</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 48 }}>
        <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.blue}`, borderRadius: 50, padding: "12px 36px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Load More</button>
      </div>
    </section>
  )
}

function AfterSalesCTA() {
  return (
    <section style={{ background: t.bgPage, padding: "0 80px 80px" }}>
      <div style={{ background: t.bgCard, borderRadius: 16, padding: "48px 64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48 }}>
        <div style={{ maxWidth: 480 }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>After Sales</p>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: "0 0 16px", lineHeight: 1.2 }}>Need Support? We're Here for You.</h2>
          <p style={{ fontSize: 14, fontWeight: 400, color: t.blue, margin: "0 0 28px", lineHeight: 1.65 }}>
            Our dedicated after sales team provides expert service and support across all our brands and product categories. Contact us online or visit your nearest store to speak with a specialist.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "12px 28px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>After Sales Support</button>
            <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.border}`, borderRadius: 50, padding: "12px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Contact Us</button>
          </div>
        </div>
        <div style={{ width: 260, flexShrink: 0 }}>
          <IllustrationPlaceholder height={200} borderRadius={12} />
        </div>
      </div>
    </section>
  )
}

export default function StoreLocator() {
  return (
    <div style={{ fontFamily: "'Roboto', sans-serif", background: "#FFFFFF", color: "#0038FF", minHeight: "100vh" }}>
      <Nav />
      <InnerPageHero />
      <MapView />
      <StatsBar />
      <StoreGrid />
      <AfterSalesCTA />
      <Footer />
    </div>
  )
}
