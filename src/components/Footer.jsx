import { Link } from "react-router-dom";

const cols = [
  {
    title: "About Trafalgar",
    links: [
      "About Us",
      "Vision & Mission",
      "History",
      "The Team",
      "Brands We Work With",
      "CSR",
    ],
  },
  {
    title: "Portfolio",
    links: ["Watches", "Jewelry", "Fashion", "Technology"],
  },
  {
    title: "Concepts & Stores",
    links: [
      "Trafalgar",
      "La Maison Du Luxe",
      "Time Vallée",
      "Options",
      "Gait",
      "Store Locator",
    ],
  },
  {
    title: "Connect",
    links: [
      "Contact Us",
      "Careers",
      "News & Events",
      "After Sales Support",
      "Make an Enquiry",
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: "#f0f4ff", color: "#0038FF" }}>
      <div
        style={{
          padding: "64px 80px 48px",
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
          gap: 48,
        }}
      >
        <div>
          <Link to="/" style={{ textDecoration: "none" }}>
            <div
              style={{
                border: "1.5px solid #3038FF",
                borderRadius: 6,
                padding: "8px 16px",
                fontSize: 13,
                fontWeight: 700,
                color: "#3038FF",
                letterSpacing: "0.08em",
                display: "inline-block",
                marginBottom: 24,
              }}
            >
              TRAFALGAR
            </div>
          </Link>
          <p
            style={{
              fontSize: 13,
              color: "#0038FF",
              lineHeight: 1.7,
              maxWidth: 240,
              marginBottom: 24,
            }}
          >
            The partner of choice for lifestyle experiential luxury retail in
            the Middle East region.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            {["in", "tw", "ig", "fb"].map((s) => (
              <div
                key={s}
                style={{
                  width: 36,
                  height: 36,
                  border: "0.5px solid #3038FF",
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#3038ff",
                  cursor: "pointer",
                }}
              >
                {s.toUpperCase()}
              </div>
            ))}
          </div>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "#3038ff",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              {col.title}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {col.links.map((link) => (
                <span
                  key={link}
                  style={{
                    fontSize: 13,
                    color: "rgba(48,56,255,0.7)",
                    cursor: "pointer",
                  }}
                >
                  {link}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          borderTop: "0.5px solid #3038ff",
          padding: "24px 80px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: 12, color: "#3038ff" }}>
          © 2025 Trafalgar Group. All rights reserved.
        </span>
        <div style={{ display: "flex", gap: 32 }}>
          {["Terms & Conditions", "Privacy Policy", "Sitemap"].map((l) => (
            <span
              key={l}
              style={{ fontSize: 12, color: "#3038ff", cursor: "pointer" }}
            >
              {l}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#3038ff" }}>ENG</span>
          <span style={{ fontSize: 11, color: "#3038ff" }}>|</span>
          <span style={{ fontSize: 11, color: "#3038ff" }}>AR</span>
        </div>
      </div>
    </footer>
  );
}
