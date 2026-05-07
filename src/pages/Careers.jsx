import { useState } from "react"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import { t } from "../shared/tokens"
import { Img, PersonAvatar } from "../shared/Shared"

const whyTrafalgar = [
  { icon: "growth",   title: "Career Growth",       body: "We invest in our people through structured development programmes, mentorship, and clear progression pathways across all roles and levels." },
  { icon: "culture",  title: "Inclusive Culture",    body: "A diverse and welcoming workplace that celebrates different backgrounds, perspectives, and experiences — because great ideas come from everywhere." },
  { icon: "brands",   title: "World-Class Brands",   body: "Work directly with over 50 of the world's most prestigious luxury brands, gaining unrivalled exposure to the global luxury retail industry." },
  { icon: "benefits", title: "Competitive Benefits", body: "Attractive remuneration, comprehensive healthcare, staff discount programmes, and a suite of well-being benefits designed around you." },
]

const departments = ["All Departments", "Retail", "Brand Management", "Marketing", "Finance", "Operations", "HR & People", "Technology"]

const vacancies = [
  { id: 1, title: "Senior Brand Manager — Watches",     dept: "Brand Management", location: "Dubai",     type: "Full-time", level: "Senior"  },
  { id: 2, title: "Retail Store Manager — Time Vallée", dept: "Retail",           location: "Abu Dhabi", type: "Full-time", level: "Manager" },
  { id: 3, title: "Digital Marketing Specialist",       dept: "Marketing",        location: "Dubai",     type: "Full-time", level: "Mid"     },
  { id: 4, title: "Financial Analyst",                  dept: "Finance",          location: "Dubai",     type: "Full-time", level: "Mid"     },
  { id: 5, title: "Luxury Sales Associate — Options",   dept: "Retail",           location: "Dubai",     type: "Full-time", level: "Entry"   },
  { id: 6, title: "HR Business Partner",                dept: "HR & People",      location: "Dubai",     type: "Full-time", level: "Senior"  },
  { id: 7, title: "Ecommerce Operations Manager",       dept: "Technology",       location: "Dubai",     type: "Full-time", level: "Manager" },
  { id: 8, title: "Visual Merchandising Coordinator",   dept: "Retail",           location: "Riyadh",    type: "Full-time", level: "Mid"     },
  { id: 9, title: "PR & Events Executive",              dept: "Marketing",        location: "Dubai",     type: "Full-time", level: "Entry"   },
]

const teamMembers = [
  { name: "Layla Hassan",    role: "Head of People & Culture",   dept: "HR & People"    },
  { name: "Omar Al Rashidi", role: "VP Human Resources",         dept: "HR & People"    },
  { name: "Sarah Mitchell",  role: "Talent Acquisition Manager", dept: "Recruitment"    },
  { name: "James Okonkwo",   role: "L&D Programme Lead",         dept: "Learning & Dev" },
]

const stats = [
  { number: "500+", label: "Employees Across the Region"   },
  { number: "35+",  label: "Nationalities in Our Team"      },
  { number: "4.7",  label: "Employee Satisfaction Score"    },
  { number: "82%",  label: "Internal Promotion Rate"        },
]

const levelColors = {
  "Senior":  { bg: t.blueDark, color: "#fff"    },
  "Manager": { bg: t.blue,     color: "#fff"    },
  "Mid":     { bg: t.bgCard,   color: t.blue    },
  "Entry":   { bg: t.bgSubtle, color: t.blueMid },
}

function InnerPageHero() {
  return (
    <section style={{ background: t.bgPage, padding: "40px 80px 48px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 80, width: 200, height: 200, opacity: 0.15, pointerEvents: "none", borderRadius: 12, overflow: "hidden" }}>
        <Img height={200} borderRadius={0} />
      </div>
      <p style={{ fontSize: 12, color: t.blueMid, margin: "0 0 16px" }}>
        <span style={{ cursor: "pointer" }}>Home</span>
        <span style={{ margin: "0 8px" }}>/</span>
        <span style={{ fontWeight: 700, color: t.blue }}>Careers</span>
      </p>
      <h1 style={{ fontSize: 48, fontWeight: 700, color: t.blue, lineHeight: 1.1, margin: "0 0 16px", maxWidth: 580 }}>Work at Trafalgar</h1>
      <p style={{ fontSize: 16, color: t.blueMid, margin: "0 0 28px", maxWidth: 520, lineHeight: 1.6 }}>
        Join one of the region's most dynamic luxury retail groups. Build your career alongside world-class brands and an exceptional team.
      </p>
      <div style={{ display: "flex", gap: 8 }}>
        {["Working Here", "Open Positions", "Our Team", "Apply"].map((tab, i) => (
          <button key={tab} style={{ borderRadius: 50, padding: "7px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", border: `1px solid ${i === 0 ? t.blue : t.border}`, background: i === 0 ? t.blue : "transparent", color: i === 0 ? "#fff" : t.blue }}>{tab}</button>
        ))}
      </div>
    </section>
  )
}

function WorkingHere() {
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ display: "flex", gap: 80, alignItems: "flex-start" }}>
        <div style={{ flex: "0 0 45%" }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 16px" }}>Working at Trafalgar</p>
          <h2 style={{ fontSize: 36, fontWeight: 700, color: t.blue, lineHeight: 1.15, margin: "0 0 24px" }}>Where Passion for Luxury Meets a Culture of Excellence</h2>
          <Img height={260} borderRadius={12} />
        </div>
        <div style={{ flex: "0 0 55%" }}>
          <p style={{ fontSize: 16, fontWeight: 400, color: t.blue, lineHeight: 1.75, margin: "0 0 16px" }}>
            At Trafalgar, we believe that great people build great brands. Our team of over 500 professionals across the region shares one thing in common — a genuine passion for luxury, a commitment to excellence, and a drive to deliver world-class experiences every single day.
          </p>
          <p style={{ fontSize: 16, fontWeight: 400, color: t.blue, lineHeight: 1.75, margin: "0 0 28px" }}>
            Whether you're starting your career in luxury retail or bringing decades of industry expertise, Trafalgar offers the environment, the brands, and the opportunities to help you grow — professionally and personally.
          </p>
          <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "10px 20px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>View Open Positions</button>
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

function WhyTrafalgar() {
  const icons = {
    growth:   <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>,
    culture:  <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    brands:   <><circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></>,
    benefits: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>,
  }
  return (
    <section style={{ background: t.bgPage, padding: "64px 80px" }}>
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Why Join Us</p>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: t.blue, margin: 0 }}>The Trafalgar Difference</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {whyTrafalgar.map(card => (
          <div key={card.title} style={{ background: t.bgCard, borderRadius: 12, padding: 24 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: t.bgWhite, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <svg width="20" height="20" fill="none" stroke={t.blue} strokeWidth="1.5" viewBox="0 0 24 24">{icons[card.icon]}</svg>
            </div>
            <p style={{ fontSize: 15, fontWeight: 700, color: t.blue, margin: "0 0 8px" }}>{card.title}</p>
            <p style={{ fontSize: 13, color: t.blueMid, margin: 0, lineHeight: 1.6 }}>{card.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function CultureStrip() {
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ marginBottom: 28 }}>
        <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Life at Trafalgar</p>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: t.blue, margin: 0 }}>See Our Culture in Action</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {[220, 280, 220].map((h, i) => (
          <Img key={i} height={h} borderRadius={12} />
        ))}
      </div>
    </section>
  )
}

function VacancyListing() {
  const [search,     setSearch]     = useState("")
  const [activeDept, setActiveDept] = useState("All Departments")
  const [sortBy,     setSortBy]     = useState("Newest")

  const filtered = vacancies.filter(v => {
    const matchSearch = v.title.toLowerCase().includes(search.toLowerCase())
    const matchDept   = activeDept === "All Departments" || v.dept === activeDept
    return matchSearch && matchDept
  })

  const deptCounts = departments.map(d => ({
    label: d,
    count: d === "All Departments" ? vacancies.length : vacancies.filter(v => v.dept === d).length,
  }))

  return (
    <section style={{ background: t.bgSubtle, padding: "64px 80px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 10px" }}>Open Positions</p>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: 0 }}>Current Vacancies</h2>
        </div>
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
        <div style={{ display: "flex", alignItems: "center", gap: 8, border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 16px", background: t.bgWhite, flex: "1 1 220px", maxWidth: 320 }}>
          <svg width="13" height="13" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search vacancies…" style={{ border: "none", outline: "none", fontSize: 13, color: t.blue, background: "transparent", width: "100%", fontFamily: "Roboto, sans-serif" }} />
        </div>
        <div style={{ position: "relative" }}>
          <select value={activeDept} onChange={e => setActiveDept(e.target.value)} style={{ appearance: "none", border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 32px 9px 14px", fontSize: 13, color: t.blue, background: t.bgWhite, cursor: "pointer", outline: "none", minWidth: 180, fontFamily: "Roboto, sans-serif" }}>
            {departments.map(d => <option key={d}>{d}</option>)}
          </select>
          <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24" style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><path d="M6 9l6 6 6-6"/></svg>
        </div>
        <div style={{ position: "relative" }}>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ appearance: "none", border: `1px solid ${t.border}`, borderRadius: 8, padding: "9px 32px 9px 14px", fontSize: 13, color: t.blue, background: t.bgWhite, cursor: "pointer", outline: "none", minWidth: 130, fontFamily: "Roboto, sans-serif" }}>
            {["Newest", "Oldest", "A – Z"].map(s => <option key={s}>{s}</option>)}
          </select>
          <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24" style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><path d="M6 9l6 6 6-6"/></svg>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
        {deptCounts.filter(d => d.count > 0).slice(0, 6).map(d => (
          <button key={d.label} onClick={() => setActiveDept(d.label)} style={{ borderRadius: 50, padding: "6px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer", border: `1px solid ${activeDept === d.label ? t.blue : t.border}`, background: activeDept === d.label ? t.blue : "transparent", color: activeDept === d.label ? "#fff" : t.blue, display: "flex", alignItems: "center", gap: 6 }}>
            {d.label === "All Departments" ? "All" : d.label}
            <span style={{ background: activeDept === d.label ? "rgba(255,255,255,0.25)" : t.bgCard, borderRadius: 99, padding: "0 6px", fontSize: 10, fontWeight: 700, color: activeDept === d.label ? "#fff" : t.blue }}>{d.count}</span>
          </button>
        ))}
      </div>
      {filtered.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {filtered.map(vacancy => {
            const ls = levelColors[vacancy.level] || { bg: t.bgCard, color: t.blue }
            return (
              <div key={vacancy.id} style={{ borderRadius: 12, border: `0.5px solid ${t.border}`, background: t.bgWhite, overflow: "hidden", cursor: "pointer" }}>
                <Img height={160} borderRadius="12px 12px 0 0" />
                <div style={{ padding: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <span style={{ background: t.bgCard, color: t.blueMid, borderRadius: 50, padding: "3px 10px", fontSize: 10, fontWeight: 600 }}>{vacancy.dept}</span>
                    <span style={{ background: ls.bg, color: ls.color, borderRadius: 50, padding: "3px 10px", fontSize: 10, fontWeight: 600 }}>{vacancy.level}</span>
                  </div>
                  <p style={{ fontSize: 18, fontWeight: 700, color: t.blue, margin: "0 0 8px", lineHeight: 1.3 }}>{vacancy.title}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      <span style={{ fontSize: 11, color: t.blueMid }}>{vacancy.location}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                      <span style={{ fontSize: 11, color: t.blueMid }}>{vacancy.type}</span>
                    </div>
                  </div>
                  <div style={{ borderTop: `0.5px solid ${t.border}`, paddingTop: 12, display: "flex", justifyContent: "flex-end" }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: t.blue, cursor: "pointer" }}>View & Apply ›</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "48px 0" }}>
          <p style={{ fontSize: 15, color: t.blueMid }}>No vacancies match your search. Try adjusting your filters.</p>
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

function PeopleTeam() {
  const [hovered, setHovered] = useState(null)
  return (
    <section style={{ background: t.bgWhite, padding: "64px 80px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 36 }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Our Team</p>
          <h2 style={{ fontSize: 36, fontWeight: 700, color: t.blue, margin: 0 }}>Meet the People Team</h2>
        </div>
        <span style={{ fontSize: 13, fontWeight: 500, color: t.blue, cursor: "pointer" }}>View Full Team ›</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        {teamMembers.map((member, i) => (
          <div key={member.name} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} style={{ background: hovered === i ? t.blue : t.bgWhite, border: `0.5px solid ${t.border}`, borderRadius: 12, padding: 20, textAlign: "center", cursor: "pointer" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
              <PersonAvatar size={80} />
            </div>
            <span style={{ fontSize: 10, fontWeight: 600, color: hovered === i ? "rgba(255,255,255,0.8)" : t.blueMid, background: hovered === i ? "rgba(255,255,255,0.15)" : t.bgCard, borderRadius: 50, padding: "2px 10px" }}>{member.dept}</span>
            <p style={{ fontSize: 15, fontWeight: 700, color: hovered === i ? "#fff" : t.blue, margin: "10px 0 4px" }}>{member.name}</p>
            <p style={{ fontSize: 12, fontWeight: 400, color: hovered === i ? "rgba(255,255,255,0.8)" : t.blueMid, margin: 0 }}>{member.role}</p>
            {hovered === i && (
              <button style={{ marginTop: 14, background: "#fff", color: t.blue, border: "none", borderRadius: 50, padding: "6px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Get in Touch</button>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function ApplyForm() {
  return (
    <section style={{ background: t.bgPage, padding: "64px 80px" }}>
      <div style={{ background: t.bgWhite, borderRadius: 16, overflow: "hidden", display: "grid", gridTemplateColumns: "40% 60%" }}>
        <div style={{ background: t.bgCard, padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <Img height={200} borderRadius={12} />
            <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "24px 0 8px" }}>HR & Recruitment</p>
            <p style={{ fontSize: 18, fontWeight: 700, color: t.blue, margin: "0 0 8px" }}>Trafalgar People Team</p>
            <p style={{ fontSize: 13, color: t.blueMid, margin: "0 0 20px" }}>careers@trafalgar.com</p>
            <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.border}`, borderRadius: 50, padding: "8px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Download Job Guide</button>
          </div>
          <div style={{ borderTop: `0.5px solid ${t.border}`, paddingTop: 20 }}>
            <p style={{ fontSize: 13, color: t.blueMid, margin: "0 0 6px" }}>Response time</p>
            <p style={{ fontSize: 15, fontWeight: 700, color: t.blue, margin: 0 }}>Within 5 business days</p>
          </div>
        </div>
        <div style={{ padding: "48px 48px" }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Speculative Application</p>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: t.blue, margin: "0 0 28px" }}>Can't Find Your Role? Get in Touch.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            {["First Name", "Last Name"].map(f => (
              <input key={f} placeholder={f} style={{ background: t.bgCard, borderRadius: 8, border: "none", padding: "14px", fontSize: 13, color: t.blue, outline: "none", fontFamily: "Roboto, sans-serif" }} />
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <input placeholder="Email Address" style={{ background: t.bgCard, borderRadius: 8, border: "none", padding: "14px", fontSize: 13, color: t.blue, outline: "none", fontFamily: "Roboto, sans-serif" }} />
            <div style={{ display: "flex", background: t.bgCard, borderRadius: 8, overflow: "hidden" }}>
              <div style={{ padding: "14px 12px", fontSize: 13, color: t.blue, borderRight: `0.5px solid ${t.border}`, whiteSpace: "nowrap" }}>🇦🇪 +971</div>
              <input placeholder="Phone Number" style={{ flex: 1, background: "transparent", border: "none", padding: "14px", fontSize: 13, color: t.blue, outline: "none", fontFamily: "Roboto, sans-serif" }} />
            </div>
          </div>
          <div style={{ position: "relative", marginBottom: 12 }}>
            <select style={{ width: "100%", appearance: "none", background: t.bgCard, borderRadius: 8, border: "none", padding: "14px 32px 14px 14px", fontSize: 13, color: t.blueMid, outline: "none", fontFamily: "Roboto, sans-serif" }}>
              <option>Department of Interest</option>
              {departments.slice(1).map(d => <option key={d}>{d}</option>)}
            </select>
            <svg width="11" height="11" fill="none" stroke={t.blueMid} strokeWidth="1.5" viewBox="0 0 24 24" style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><path d="M6 9l6 6 6-6"/></svg>
          </div>
          <textarea placeholder="Tell us about yourself and what role you're looking for…" rows={4} style={{ width: "100%", background: t.bgCard, borderRadius: 8, border: "none", padding: "14px", fontSize: 13, color: t.blue, outline: "none", resize: "none", fontFamily: "Roboto, sans-serif", marginBottom: 12 }} />
          <div style={{ border: `1px dashed ${t.border}`, borderRadius: 8, padding: "14px", textAlign: "center", marginBottom: 20, cursor: "pointer" }}>
            <p style={{ fontSize: 13, color: t.blueMid, margin: 0 }}>Upload CV / Resume — PDF, DOCX (max 5MB)</p>
          </div>
          <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "13px 32px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer", width: "100%" }}>Submit Application</button>
        </div>
      </div>
    </section>
  )
}

function LifeCTA() {
  return (
    <section style={{ background: t.bgWhite, padding: "0 80px 80px" }}>
      <div style={{ background: t.bgCard, borderRadius: 16, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 340px" }}>
        <div style={{ padding: "48px 64px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <p style={{ fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", textTransform: "uppercase", color: t.blueMid, margin: "0 0 12px" }}>Life at Trafalgar</p>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: t.blue, margin: "0 0 16px", lineHeight: 1.2 }}>Your Next Chapter Starts Here</h2>
          <p style={{ fontSize: 14, fontWeight: 400, color: t.blue, margin: "0 0 28px", lineHeight: 1.65 }}>
            Whether you're applying for a specific role or exploring what Trafalgar has to offer, we'd love to hear from you. Browse our vacancies or reach out directly to our people team.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: t.blue, color: "#fff", borderRadius: 50, padding: "12px 28px", fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>Browse All Roles</button>
            <button style={{ background: "transparent", color: t.blue, border: `1px solid ${t.border}`, borderRadius: 50, padding: "12px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Contact HR Team</button>
          </div>
        </div>
        <Img height={300} borderRadius="0 16px 16px 0" />
      </div>
    </section>
  )
}

export default function Careers() {
  return (
    <div style={{ fontFamily: "'Roboto', sans-serif", background: "#FFFFFF", color: "#0038FF", minHeight: "100vh" }}>
      <Nav />
      <InnerPageHero />
      <WorkingHere />
      <StatsBar />
      <WhyTrafalgar />
      <CultureStrip />
      <VacancyListing />
      <PeopleTeam />
      <ApplyForm />
      <LifeCTA />
      <Footer />
    </div>
  )
}
