import { useState } from "react"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import { t } from "../shared/tokens"
import { IllustrationPlaceholder, PersonAvatar } from "../shared/Shared"

const stats = [
  { number: "50+",  label: "Luxury Brands"            },
  { number: "100+", label: "Stores Across the Region"  },
  { number: "30+",  label: "Years of Excellence"       },
  { number: "4",    label: "Product Categories"         },
]

const historyMilestones = [
  { year: "1993", title: "The Beginning",         body: "Trafalgar was founded in the UAE with a single vision — to bring the world's most coveted luxury brands to the region's most discerning consumers." },
  { year: "2001", title: "Regional Expansion",    body: "We opened our first stores across the Gulf, establishing Trafalgar as the premier luxury retail destination in the Middle East." },
  { year: "2010", title: "Portfolio Milestone",   body: "Reached a landmark 25 brand partnerships, adding major names in Watches, Jewelry, Fashion, and Technology to our portfolio." },
  { year: "2018", title: "Concept Stores Launch", body: "Launched Time Vallée and La Maison Du Luxe — immersive luxury concept destinations redefining the in-store experience." },
  { year: "2024", title: "30+ Years & Growing",   body: "Today, Trafalgar operates over 100 locations, represents 50+ global luxury brands, and continues to set the standard for luxury retail." },
]

const teamMembers = [
  { name: "James Okonkwo",   role: "Chief Executive Officer",        dept: "Executive"  },
  { name: "Sarah Mitchell",  role: "Chief Commercial Officer",       dept: "Executive"  },
  { name: "Priya Sharma",    role: "Group Marketing Director",       dept: "Marketing"  },
  { name: "Ahmad Dias",      role: "VP Brand Partnerships",          dept: "Commercial" },
  { name: "Livia Baptista",  role: "Head of Retail Operations",      dept: "Operations" },
  { name: "Carter Gouse",    role: "Director of Concept Experience", dept: "Concepts"   },
  { name: "Omar Al Rashidi", role: "Head of Finance & Strategy",     dept: "Finance"    },
  { name: "Nadia Khalil",    role: "Director of HR & People",        dept: "People"     },
]

const brands = [
  "Patek Philippe", "Chopard", "IWC Schaffhausen", "Messika",
  "Moncler", "Balenciaga", "Apple Premium", "Bang & Olufsen",
  "Cartier", "Bulgari", "Valentino", "Dior",
]

const csrInitiatives = [
  { title: "Environmental Stewardship",  body: "Reducing our carbon footprint across all retail locations through sustainable store design and energy efficiency programmes." },
  { title: "Community Investment",       body: "Supporting local communities through education initiatives, youth mentorship, and cultural heritage preservation projects." },
  { title: "Ethical Supply Chain",       body: "Ensuring all brand partners adhere to the highest standards of ethical sourcing, labour rights, and environmental responsibility." },
  { title: "Diversity & Inclusion",      body: "Building an inclusive workplace that reflects the rich diversity of the communities and customers we serve across the region." },
]

function InnerPageHero() {
  return (
    <section style={{ background: t.bgPage, padding: "40px 80px 48px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -20, right: 60, opacity: 0.12, pointerEvents: "none" }}>
        <svg width="280" height="280" viewBox="0 0 200 200" fill="none"><ellipse cx="100" cy="100" rx="95" ry="38" stroke="#0038FF" strokeWidth="1.2" opacity="0.4" transform="rotate(-20 100 100)"/><circle cx="100" cy="100" r="68" fill="#E0E9FF" stroke="#0038FF" strokeWidth="1"/></svg>
      </div>
      <p style={{ fontSize: 12, color: t.blueMid, margin: "0 0 16px" }}>
        <span style={{ cursor: "pointer" }}>Home</span>
        <span style={{ margin: "0 8px" }}>/</span>
        <span style={{ fontWeight: 700, color: t.blue }}>About Us</span>
      </p>
      <h1 style={{ fontSize: 48, fontWeight: 700, color: t.blue, lineHeight: 1.1, margin: "0 0 16px", maxWidth: 640 }}>Who We Are</h1>
      <p style={{ fontSize: 16, color: t.blueMid, margin: 0, maxWidth: 560, lineHeight: 1.6 }}>
        A legacy of luxury retail excellence — three decades of connecting the world's most coveted brands with the region's most discerning customers.
      </p>
      <div style={{ display: "flex", gap: 8, marginTop: 28 }}>
        {["Overview", "Vision & Mission", "History", "The Team", "Brands", "CSR"].map((tab, i) => (
          <button key={tab} style={{ borderRadius: 50, padding: "7px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", border: `1px solid ${i === 0 ? t.blue : t.border}`, background: i === 0 ? t.blue : "transparent", color: i === 0 ? "#fff" : t.blue }}>{tab}</button>
        ))}
      </div>
    </section>
  )
}

function IntroSection() {
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ display: "flex", gap: 80, alignItems: "flex-start" }}>
        <div style={{ flex: "0 0 45%" }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 16px" }}>About Trafalgar</p>
          <h2 style={{ fontSize: 40, fontWeight: 700, color: t.blue, lineHeight: 1.15, margin: 0 }}>A Legacy of Luxury Retail & Brand Excellence</h2>
        </div>
        <div style={{ flex: "0 0 55%" }}>
          <p style={{ fontSize: 16, fontWeight: 400, color: t.blue, lineHeight: 1.75, margin: "0 0 16px" }}>
            Founded in 1993, Trafalgar is one of the Middle East's most respected luxury retail and brand distribution groups. We represent over 50 of the world's most prestigious brands across Watches, Jewelry, Fashion, and Technology — bringing them to life through world-class retail experiences across the UAE and the wider region.
          </p>
          <p style={{ fontSize: 16, fontWeight: 400, color: t.blue, lineHeight: 1.75, margin: "0 0 28px" }}>
            Our success is built on long-term partnerships, deep market expertise, and an unwavering commitment to the luxury experience — both for our brand partners and for our customers.
          </p>
          <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "10px 20px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>Learn More About Our Story</button>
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

function VisionMission() {
  return (
    <section style={{ background: t.bgSubtle, padding: "64px 80px" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Our Purpose</p>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: t.blue, margin: 0 }}>Vision & Mission</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div style={{ background: t.blue, borderRadius: 16, padding: "40px 40px" }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
            <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>
          </div>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", margin: "0 0 12px" }}>Our Vision</p>
          <h3 style={{ fontSize: 24, fontWeight: 700, color: "#fff", margin: "0 0 16px", lineHeight: 1.3 }}>To be the most trusted luxury retail partner in the region</h3>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.85)", lineHeight: 1.7, margin: 0 }}>
            We aspire to be the bridge between the world's greatest luxury brands and the region's most discerning customers — creating experiences that are as exceptional as the brands we represent.
          </p>
        </div>
        <div style={{ background: t.bgWhite, borderRadius: 16, border: `0.5px solid ${t.border}`, padding: "40px 40px" }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: t.bgCard, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
            <svg width="22" height="22" fill="none" stroke={t.blue} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </div>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Our Mission</p>
          <h3 style={{ fontSize: 24, fontWeight: 700, color: t.blue, margin: "0 0 16px", lineHeight: 1.3 }}>Delivering world-class luxury experiences through lasting partnerships</h3>
          <p style={{ fontSize: 15, color: t.blue, lineHeight: 1.7, margin: 0 }}>
            Through deep expertise, operational excellence, and a passion for luxury, we bring global brands to life in the region — delivering unmatched experiences for customers and commercial success for our partners.
          </p>
        </div>
      </div>
    </section>
  )
}

function History() {
  const [active, setActive] = useState(0)
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ marginBottom: 48 }}>
        <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Our Journey</p>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: t.blue, margin: 0 }}>30 Years of History</h2>
      </div>
      <div style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>
        <div style={{ width: 200, flexShrink: 0, display: "flex", flexDirection: "column", gap: 0, position: "relative" }}>
          <div style={{ position: "absolute", left: 15, top: 20, bottom: 20, width: 1, background: t.border }} />
          {historyMilestones.map((m, i) => (
            <div key={m.year} onClick={() => setActive(i)} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", cursor: "pointer", position: "relative" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: active === i ? t.blue : t.bgWhite, border: `2px solid ${active === i ? t.blue : t.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, zIndex: 1 }}>
                {active === i && <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#fff" }} />}
              </div>
              <span style={{ fontSize: 14, fontWeight: active === i ? 700 : 400, color: active === i ? t.blue : t.blueMid }}>{m.year}</span>
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ background: t.bgPage, borderRadius: 16, padding: "40px", border: `0.5px solid ${t.border}` }}>
            <span style={{ fontSize: 48, fontWeight: 700, color: t.border }}>{historyMilestones[active].year}</span>
            <h3 style={{ fontSize: 28, fontWeight: 700, color: t.blue, margin: "12px 0 16px" }}>{historyMilestones[active].title}</h3>
            <p style={{ fontSize: 16, color: t.blue, lineHeight: 1.75, margin: "0 0 28px" }}>{historyMilestones[active].body}</p>
            <IllustrationPlaceholder height={240} borderRadius={12} />
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <button onClick={() => setActive(a => Math.max(0, a - 1))} style={{ width: 40, height: 40, borderRadius: "50%", border: `1.5px solid ${t.border}`, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <svg width="14" height="14" fill="none" stroke={t.blue} strokeWidth="2" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button onClick={() => setActive(a => Math.min(historyMilestones.length - 1, a + 1))} style={{ width: 40, height: 40, borderRadius: "50%", background: t.blue, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <svg width="14" height="14" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
            </button>
            <span style={{ fontSize: 12, color: t.blueMid, alignSelf: "center", marginLeft: 4 }}>
              {String(active + 1).padStart(2, "0")} / {String(historyMilestones.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function TheTeam() {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  return (
    <section style={{ background: t.bgSubtle, padding: "64px 80px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 36 }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Leadership</p>
          <h2 style={{ fontSize: 40, fontWeight: 700, color: t.blue, margin: 0 }}>The Team</h2>
        </div>
        <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "10px 20px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>Work at Trafalgar →</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        {teamMembers.map((member, i) => (
          <div key={member.name} onMouseEnter={() => setHoveredIdx(i)} onMouseLeave={() => setHoveredIdx(null)} style={{ background: hoveredIdx === i ? t.blue : t.bgWhite, border: `0.5px solid ${t.border}`, borderRadius: 12, padding: 20, textAlign: "center", cursor: "pointer", transition: "background 0.15s" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
              <PersonAvatar size={80} />
            </div>
            <span style={{ fontSize: 10, fontWeight: 600, color: hoveredIdx === i ? "rgba(255,255,255,0.8)" : t.blueMid, background: hoveredIdx === i ? "rgba(255,255,255,0.15)" : t.bgCard, borderRadius: 50, padding: "3px 10px", letterSpacing: "0.04em" }}>{member.dept}</span>
            <p style={{ fontSize: 15, fontWeight: 700, color: hoveredIdx === i ? "#fff" : t.blue, margin: "10px 0 4px" }}>{member.name}</p>
            <p style={{ fontSize: 12, fontWeight: 400, color: hoveredIdx === i ? "rgba(255,255,255,0.8)" : t.blueMid, margin: 0, lineHeight: 1.4 }}>{member.role}</p>
            {hoveredIdx === i && (
              <button style={{ marginTop: 14, background: "#fff", color: t.blue, border: "none", borderRadius: 50, padding: "6px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Learn More</button>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function BrandsSection() {
  const [activeFilter, setActiveFilter] = useState("All")
  const filters = ["All", "Watches", "Jewelry", "Fashion", "Technology"]
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 36 }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Our Partners</p>
          <h2 style={{ fontSize: 40, fontWeight: 700, color: t.blue, margin: 0 }}>Brands We Work With</h2>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {filters.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{ borderRadius: 50, padding: "6px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer", border: `1px solid ${activeFilter === f ? t.blue : t.border}`, background: activeFilter === f ? t.blue : "transparent", color: activeFilter === f ? "#fff" : t.blue }}>{f}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16 }}>
        {brands.map(brand => (
          <div key={brand} style={{ background: t.bgWhite, border: `0.5px solid ${t.border}`, borderRadius: 12, padding: "24px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <div style={{ border: `1.5px solid ${t.border}`, borderRadius: 6, padding: "6px 10px", fontSize: 10, color: t.border, fontWeight: 500 }}>LOGO</div>
            <span style={{ fontSize: 11, fontWeight: 500, color: t.blueMid, textAlign: "center" }}>{brand}</span>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 32 }}>
        <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.blue}`, borderRadius: 50, padding: "10px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>View Full Portfolio</button>
      </div>
    </section>
  )
}

function CSRSection() {
  return (
    <section style={{ background: t.bgPage, padding: "64px 80px" }}>
      <div style={{ marginBottom: 40 }}>
        <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Corporate Responsibility</p>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <h2 style={{ fontSize: 40, fontWeight: 700, color: t.blue, margin: 0, maxWidth: 480 }}>Committed to a Better Future</h2>
          <p style={{ fontSize: 15, color: t.blue, lineHeight: 1.65, maxWidth: 440, margin: 0 }}>
            At Trafalgar, we believe luxury and responsibility go hand in hand. Our CSR programme reflects our commitment to the environment, our communities, and our people.
          </p>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
        {csrInitiatives.map(csr => (
          <div key={csr.title} style={{ background: t.bgCard, borderRadius: 12, padding: 24 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: t.bgWhite, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <svg width="20" height="20" fill="none" stroke={t.blue} strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
            </div>
            <p style={{ fontSize: 15, fontWeight: 700, color: t.blue, margin: "0 0 8px" }}>{csr.title}</p>
            <p style={{ fontSize: 13, color: t.blueMid, margin: 0, lineHeight: 1.6 }}>{csr.body}</p>
          </div>
        ))}
      </div>
      <IllustrationPlaceholder height={280} borderRadius={16} />
    </section>
  )
}

function WorkAtTrafalgarCTA() {
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ background: t.bgCard, borderRadius: 16, padding: "48px 64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ maxWidth: 500 }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Join Our Team</p>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: "0 0 16px", lineHeight: 1.2 }}>Work at Trafalgar</h2>
          <p style={{ fontSize: 15, color: t.blue, margin: "0 0 28px", lineHeight: 1.65 }}>
            Be part of a team that brings the world's greatest luxury brands to life. We're always looking for passionate, driven people to join our growing family across retail, brand management, and corporate functions.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "12px 28px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>View Open Positions</button>
            <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.border}`, borderRadius: 50, padding: "12px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Learn About Our Culture</button>
          </div>
        </div>
        <div style={{ width: 300, flexShrink: 0 }}>
          <IllustrationPlaceholder height={220} borderRadius={12} />
        </div>
      </div>
    </section>
  )
}

export default function AboutUs() {
  return (
    <div style={{ fontFamily: "'Roboto', sans-serif", background: t.bgWhite, color: t.blue, minHeight: "100vh" }}>
      <Nav />
      <InnerPageHero />
      <IntroSection />
      <StatsBar />
      <VisionMission />
      <History />
      <TheTeam />
      <BrandsSection />
      <CSRSection />
      <WorkAtTrafalgarCTA />
      <Footer />
    </div>
  )
}
