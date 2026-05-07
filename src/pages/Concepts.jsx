import { useState } from "react"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import { t } from "../shared/tokens"
import { Img, LogoBadge } from "../shared/Shared"

const concepts = [
  { id: 1, name: "Trafalgar",       type: "Multi-Brand",          tagline: "The Ultimate Luxury Destination",              body: "Our flagship multi-brand retail concept, bringing together the world's most coveted luxury brands under one distinguished roof — spanning Watches, Jewelry, Fashion, and Technology.", brands: ["Patek Philippe", "Chopard", "IWC", "Messika"], stores: 12, ecommerce: false, featured: true  },
  { id: 2, name: "La Maison Du Luxe", type: "Curated Luxury",     tagline: "A House of Rare & Exceptional Luxury",         body: "An intimate destination for the most discerning collectors. La Maison Du Luxe is curated by hand — every piece selected for its rarity, provenance, and exceptional craftsmanship.", brands: ["Cartier", "Bulgari", "Valentino"], stores: 4, ecommerce: false, featured: false },
  { id: 3, name: "Time Vallée",     type: "Watch Boutique",        tagline: "The Premier Watch Destination",                body: "Dedicated entirely to the art of fine watchmaking. Time Vallée showcases the most celebrated names in Swiss and European horology — a sanctuary for those who truly understand timekeeping.", brands: ["Patek Philippe", "A. Lange & Söhne", "IWC"], stores: 6, ecommerce: false, featured: false },
  { id: 4, name: "Options",         type: "Lifestyle & Fashion",   tagline: "Contemporary Luxury for the Modern Consumer",  body: "Curating the most relevant brands in ready-to-wear, accessories, and footwear for today's modern luxury consumer — vibrant, accessible, and unmistakably on-trend.", brands: ["Moncler", "Valentino", "Balenciaga"], stores: 8, ecommerce: false, featured: false },
  { id: 5, name: "Gait",            type: "Footwear & Accessories", tagline: "Step Into the World of Luxury Footwear",      body: "A dedicated footwear and accessories concept for those who believe every step should be taken in style — featuring the finest collections from the world's leading luxury houses.", brands: ["Valentino", "Balenciaga", "Moncler"], stores: 5, ecommerce: false, featured: false },
  { id: 6, name: "E-commerce",      type: "Online Store",          tagline: "Shop the Trafalgar World Online",              body: "The Trafalgar luxury experience at your fingertips. Our e-commerce platforms offer a curated selection of luxury brands with the same dedication to service you'd expect in our stores.", brands: [], stores: 0, ecommerce: true, featured: false },
]

const stats = [
  { number: "6",   label: "Distinct Concepts"         },
  { number: "35+", label: "Locations Across Concepts"  },
  { number: "50+", label: "Brands Represented"         },
  { number: "30+", label: "Years of Luxury Retail"     },
]

const featureCards = [
  { title: "Flagship Retail",  body: "Grand multi-brand destinations bringing the world's most coveted names together in one exceptional space." },
  { title: "Curated Boutique", body: "Intimate, hand-selected environments where rarity and provenance define every single item on display." },
  { title: "Specialist Store", body: "Dedicated category concepts — from fine watchmaking to premium footwear — for the true connoisseur." },
  { title: "Digital Commerce", body: "A seamless online experience extending the Trafalgar standard of luxury beyond the physical boutique." },
]

function InnerPageHero() {
  return (
    <section style={{ background: t.bgPage, padding: "40px 80px 48px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 80, width: 200, height: 200, opacity: 0.18, pointerEvents: "none", borderRadius: 12, overflow: "hidden" }}>
        <Img height={200} borderRadius={0} />
      </div>
      <p style={{ fontSize: 12, color: t.blueMid, margin: "0 0 16px" }}>
        <span style={{ cursor: "pointer" }}>Home</span>
        <span style={{ margin: "0 8px" }}>/</span>
        <span style={{ fontWeight: 700, color: t.blue }}>Concepts</span>
      </p>
      <h1 style={{ fontSize: 48, fontWeight: 700, color: t.blue, lineHeight: 1.1, margin: "0 0 16px", maxWidth: 600 }}>Our Concepts</h1>
      <p style={{ fontSize: 16, color: t.blueMid, margin: "0 0 28px", maxWidth: 520, lineHeight: 1.6 }}>
        Six distinct luxury retail experiences — each crafted with a unique vision, curated selection, and its own unmistakable identity.
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {["All Concepts", ...concepts.map(c => c.name)].map((tab, i) => (
          <button key={tab} style={{ borderRadius: 50, padding: "7px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", border: `1px solid ${i === 0 ? t.blue : t.border}`, background: i === 0 ? t.blue : "transparent", color: i === 0 ? "#fff" : t.blue, whiteSpace: "nowrap" }}>{tab}</button>
        ))}
      </div>
    </section>
  )
}

function StatementIntro() {
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontSize: 12, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 20px" }}>Distinct Experiences</p>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: t.blue, lineHeight: 1.25, margin: "0 0 20px" }}>
          Each Concept Tells a Different Story. Each Delivers the Same Uncompromising Standard of Luxury.
        </h2>
        <p style={{ fontSize: 14, color: t.blueMid, lineHeight: 1.7, margin: 0 }}>
          From the grand multi-brand flagship to the intimate curated boutique, every Trafalgar concept is designed around a singular vision — to create retail experiences as extraordinary as the brands within them.
        </p>
      </div>
    </section>
  )
}

function FeaturedSpotlight() {
  const c = concepts[0]
  return (
    <section style={{ background: t.bgWhite, padding: "0 80px 64px" }}>
      <div style={{ borderRadius: 16, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr", border: `0.5px solid ${t.border}` }}>
        <Img height={440} borderRadius="16px 0 0 16px" />
        <div style={{ background: t.bgCard, padding: "48px 48px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Flagship Concept</p>
          <div style={{ marginBottom: 16 }}><LogoBadge /></div>
          <h2 style={{ fontSize: 36, fontWeight: 700, color: t.blue, margin: "0 0 8px", lineHeight: 1.15 }}>{c.name}</h2>
          <span style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "4px 12px", fontSize: 11, fontWeight: 600, alignSelf: "flex-start", marginBottom: 16 }}>{c.type}</span>
          <p style={{ fontSize: 20, fontWeight: 700, color: t.blue, margin: "0 0 12px", lineHeight: 1.3 }}>{c.tagline}</p>
          <p style={{ fontSize: 15, fontWeight: 400, color: t.blue, lineHeight: 1.7, margin: "0 0 20px" }}>{c.body}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
            {c.brands.map(b => (
              <span key={b} style={{ background: t.bgWhite, color: t.blueMid, border: `0.5px solid ${t.border}`, borderRadius: 50, padding: "4px 12px", fontSize: 11, fontWeight: 500 }}>{b}</span>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 28 }}>
            <svg width="12" height="12" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span style={{ fontSize: 13, color: t.blueMid }}>{c.stores} store locations</span>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "10px 24px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>Explore Concept</button>
            <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.border}`, borderRadius: 50, padding: "10px 24px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Visit Stores</button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ConceptsGrid() {
  const [hovered, setHovered] = useState(null)
  const remaining = concepts.slice(1)
  return (
    <section style={{ background: t.bgSubtle, padding: "64px 80px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 10px" }}>All Concepts</p>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: 0 }}>Explore Each World</h2>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {[0, 1].map(i => (
            <div key={i} style={{ width: 36, height: 36, borderRadius: "50%", border: i === 0 ? `1.5px solid ${t.border}` : "none", background: i === 1 ? t.blue : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <svg width="12" height="12" fill="none" stroke={i === 1 ? "#fff" : t.blue} strokeWidth="2" viewBox="0 0 24 24">
                {i === 0 ? <path d="M15 18l-6-6 6-6"/> : <path d="M9 18l6-6-6-6"/>}
              </svg>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
        {remaining.map(concept => (
          <div key={concept.id} onMouseEnter={() => setHovered(concept.id)} onMouseLeave={() => setHovered(null)} style={{ borderRadius: 12, border: `0.5px solid ${t.border}`, overflow: "hidden", background: t.bgWhite, cursor: "pointer" }}>
            <div style={{ position: "relative" }}>
              <Img height={220} borderRadius="12px 12px 0 0" />
              <div style={{ position: "absolute", top: 12, right: 12 }}><LogoBadge /></div>
              <div style={{ position: "absolute", top: 12, left: 12, background: concept.ecommerce ? t.bgCard : t.blue, color: concept.ecommerce ? t.blue : "#fff", borderRadius: 50, padding: "3px 10px", fontSize: 10, fontWeight: 600 }}>{concept.type}</div>
              {concept.ecommerce && (
                <div style={{ position: "absolute", bottom: 12, right: 12, background: t.blue, color: "#fff", borderRadius: 50, padding: "4px 12px", fontSize: 10, fontWeight: 600 }}>External Link ↗</div>
              )}
            </div>
            <div style={{ padding: 20 }}>
              <p style={{ fontSize: 18, fontWeight: 700, color: t.blue, margin: "0 0 6px" }}>{concept.name}</p>
              <p style={{ fontSize: 13, fontWeight: 400, color: t.blueMid, margin: "0 0 10px", fontStyle: "italic" }}>{concept.tagline}</p>
              <p style={{ fontSize: 14, fontWeight: 400, color: t.blue, margin: "0 0 14px", lineHeight: 1.55 }}>{concept.body}</p>
              {concept.brands.length > 0 && (
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                  {concept.brands.map(b => (
                    <span key={b} style={{ background: t.bgCard, color: t.blueMid, border: `0.5px solid ${t.border}`, borderRadius: 50, padding: "3px 10px", fontSize: 10, fontWeight: 500 }}>{b}</span>
                  ))}
                </div>
              )}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `0.5px solid ${t.border}`, paddingTop: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  {!concept.ecommerce ? (
                    <>
                      <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      <span style={{ fontSize: 11, color: t.blueMid }}>{concept.stores} stores</span>
                    </>
                  ) : (
                    <span style={{ fontSize: 11, color: t.blueMid }}>Shop Online ↗</span>
                  )}
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, color: t.blue, cursor: "pointer" }}>{concept.ecommerce ? "Visit Store ›" : "Explore ›"}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ConceptTypes() {
  return (
    <section style={{ background: t.bgPage, padding: "64px 80px" }}>
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>How We Operate</p>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: t.blue, margin: 0 }}>Four Models of Luxury Retail</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {featureCards.map((card, i) => (
          <div key={card.title} style={{ background: t.bgCard, borderRadius: 12, padding: 24 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: t.bgWhite, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <svg width="20" height="20" fill="none" stroke={t.blue} strokeWidth="1.5" viewBox="0 0 24 24">
                {i === 0 && <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>}
                {i === 1 && <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>}
                {i === 2 && <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>}
                {i === 3 && <><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>}
              </svg>
            </div>
            <p style={{ fontSize: 15, fontWeight: 700, color: t.blue, margin: "0 0 8px" }}>{card.title}</p>
            <p style={{ fontSize: 13, color: t.blueMid, margin: 0, lineHeight: 1.6 }}>{card.body}</p>
          </div>
        ))}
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

function DetailRows() {
  const details = concepts.slice(1, 3)
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ marginBottom: 48 }}>
        <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>In Focus</p>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: t.blue, margin: 0 }}>Spotlight Concepts</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        {details.map((concept, i) => (
          <div key={concept.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "center", background: t.bgSubtle, borderRadius: 16, overflow: "hidden", border: `0.5px solid ${t.border}` }}>
            {i % 2 === 0 ? (
              <>
                <Img height={320} borderRadius="16px 0 0 16px" />
                <div style={{ padding: "40px 40px 40px 0" }}>
                  <div style={{ marginBottom: 12 }}><LogoBadge /></div>
                  <span style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "3px 10px", fontSize: 10, fontWeight: 600, display: "inline-block", marginBottom: 12 }}>{concept.type}</span>
                  <h3 style={{ fontSize: 28, fontWeight: 700, color: t.blue, margin: "0 0 8px", lineHeight: 1.2 }}>{concept.name}</h3>
                  <p style={{ fontSize: 16, fontWeight: 700, color: t.blue, margin: "0 0 12px" }}>{concept.tagline}</p>
                  <p style={{ fontSize: 14, fontWeight: 400, color: t.blue, lineHeight: 1.65, margin: "0 0 20px" }}>{concept.body}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 20 }}>
                    <svg width="12" height="12" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <span style={{ fontSize: 12, color: t.blueMid }}>{concept.stores} locations</span>
                  </div>
                  <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "10px 24px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>Explore {concept.name} ›</button>
                </div>
              </>
            ) : (
              <>
                <div style={{ padding: "40px 0 40px 40px" }}>
                  <div style={{ marginBottom: 12 }}><LogoBadge /></div>
                  <span style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "3px 10px", fontSize: 10, fontWeight: 600, display: "inline-block", marginBottom: 12 }}>{concept.type}</span>
                  <h3 style={{ fontSize: 28, fontWeight: 700, color: t.blue, margin: "0 0 8px", lineHeight: 1.2 }}>{concept.name}</h3>
                  <p style={{ fontSize: 16, fontWeight: 700, color: t.blue, margin: "0 0 12px" }}>{concept.tagline}</p>
                  <p style={{ fontSize: 14, fontWeight: 400, color: t.blue, lineHeight: 1.65, margin: "0 0 20px" }}>{concept.body}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 20 }}>
                    <svg width="12" height="12" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <span style={{ fontSize: 12, color: t.blueMid }}>{concept.stores} locations</span>
                  </div>
                  <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "10px 24px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>Explore {concept.name} ›</button>
                </div>
                <Img height={320} borderRadius="0 16px 16px 0" />
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function StoreLocatorCTA() {
  return (
    <section style={{ background: t.bgPage, padding: "0 80px 80px" }}>
      <div style={{ background: t.bgCard, borderRadius: 16, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 360px" }}>
        <div style={{ padding: "48px 64px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Visit Us</p>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: "0 0 16px", lineHeight: 1.2 }}>Find a Concept Store Near You</h2>
          <p style={{ fontSize: 14, fontWeight: 400, color: t.blue, margin: "0 0 28px", lineHeight: 1.65 }}>
            With over 35 concept store locations across the UAE and the wider region, a world-class luxury retail experience is never far away. Use our store locator to find the nearest Trafalgar concept.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "12px 28px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>Find a Store</button>
            <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.border}`, borderRadius: 50, padding: "12px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>View Ecommerce ↗</button>
          </div>
        </div>
        <Img height={280} borderRadius="0 16px 16px 0" />
      </div>
    </section>
  )
}

export default function Concepts() {
  return (
    <div style={{ fontFamily: "'Roboto', sans-serif", background: "#FFFFFF", color: "#0038FF", minHeight: "100vh" }}>
      <Nav />
      <InnerPageHero />
      <StatementIntro />
      <FeaturedSpotlight />
      <ConceptsGrid />
      <ConceptTypes />
      <StatsBar />
      <DetailRows />
      <StoreLocatorCTA />
      <Footer />
    </div>
  )
}
