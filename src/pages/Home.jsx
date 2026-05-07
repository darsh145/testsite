import { useState } from "react";
import { Link } from "react-router-dom";
import { IllustrationPlaceholder, Img } from "../shared/Shared";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

function HeroSection() {
  return (
    <section
      style={{
        background: "#F0F4FF",
        padding: "0 80px",
        minHeight: 560,
        display: "flex",
        alignItems: "stretch",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingRight: 64,
          paddingTop: 80,
          paddingBottom: 80,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 400,
            color: "#0038FF",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          The Partner of Choice for Lifestyle Luxury Retail
        </div>
        <h1
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#0038FF",
            lineHeight: 1.1,
            margin: "0 0 24px",
            maxWidth: 560,
          }}
        >
          A Legacy of
          <br />
          Luxury Retail
          <br />
          in the Region
        </h1>
        <p
          style={{
            fontSize: 16,
            color: "#0038FF",
            lineHeight: 1.7,
            maxWidth: 440,
            margin: "0 0 40px",
          }}
        >
          Trafalgar is a leading regional luxury retailer across watches &
          jewelry, fashion, and technology — bringing the world's finest brands
          closer to you.
        </p>
        <div style={{ display: "flex", gap: 16 }}>
          <Link
            to="/portfolio"
            style={{
              background: "#0038FF",
              color: "#FFFFFF",
              borderRadius: 28,
              padding: "12px 28px",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            Explore Portfolio
          </Link>
          <Link
            to="/store-locator"
            style={{
              border: "1.5px solid #0038FF",
              color: "#0038FF",
              borderRadius: 28,
              padding: "12px 28px",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            Find a Store
          </Link>
        </div>
      </div>
      <div
        style={{
          width: 480,
          display: "flex",
          alignItems: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "100%",
            height: 420,
            borderRadius: "16px 0 0 16px",
            overflow: "hidden",
            border: "0.5px solid rgba(255,255,255,0.15)",
          }}
        >
          <Img height={420} borderRadius={0} />
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: -24,
            background: "#FFFFFF",
            borderRadius: 12,
            padding: "16px 20px",
            border: "0.5px solid #B3C5FF",
            minWidth: 160,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, color: "#0038FF" }}>
            40+
          </div>
          <div style={{ fontSize: 12, color: "#6685FF", marginTop: 4 }}>
            Years of Luxury Retail
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 40,
            right: -24,
            background: "#FFFFFF",
            borderRadius: 12,
            padding: "16px 20px",
            border: "0.5px solid #B3C5FF",
            minWidth: 160,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, color: "#0038FF" }}>
            100+
          </div>
          <div style={{ fontSize: 12, color: "#6685FF", marginTop: 4 }}>
            Global Luxury Brands
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatIsTrafalgar() {
  const stats = [
    { value: "4", label: "Retail Sectors" },
    { value: "5+", label: "Concept Stores" },
    { value: "50+", label: "Store Locations" },
    { value: "1980", label: "Founded" },
  ];
  return (
    <section style={{ background: "#FFFFFF", padding: "80px 80px" }}>
      <div style={{ display: "flex", gap: 80, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 400,
              color: "#6685FF",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            About Trafalgar
          </div>
          <h2
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "#0038FF",
              lineHeight: 1.15,
              margin: "0 0 24px",
            }}
          >
            What is Trafalgar?
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "#0038FF",
              lineHeight: 1.8,
              marginBottom: 24,
              opacity: 0.75,
              maxWidth: 480,
            }}
          >
            Trafalgar is a regional luxury group that brings together the
            world's most sought-after brands under one roof. From haute
            horlogerie and fine jewelry to cutting-edge technology and fashion,
            we curate experiences that define the luxury lifestyle.
          </p>
          <p
            style={{
              fontSize: 16,
              color: "#0038FF",
              lineHeight: 1.8,
              marginBottom: 40,
              opacity: 0.75,
              maxWidth: 480,
            }}
          >
            With decades of expertise and deep regional roots, we are the
            trusted retail partner for global luxury houses looking to connect
            with discerning customers across the Middle East and beyond.
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            <Link
              to="/about"
              style={{
                background: "#0038FF",
                color: "#FFFFFF",
                borderRadius: 28,
                padding: "12px 28px",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              Learn More
            </Link>
            <Link
              to="/about"
              style={{
                border: "1.5px solid #0038FF",
                color: "#0038FF",
                borderRadius: 28,
                padding: "12px 28px",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              Our History
            </Link>
          </div>
        </div>
        <div style={{ width: 480 }}>
          <IllustrationPlaceholder height={380} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              marginTop: 24,
            }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                style={{
                  background: "#F0F4FF",
                  borderRadius: 12,
                  padding: "20px 24px",
                  border: "0.5px solid #B3C5FF",
                }}
              >
                <div
                  style={{ fontSize: 32, fontWeight: 700, color: "#0038FF" }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: 13, color: "#6685FF", marginTop: 4 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PortfolioSection() {
  const [hovered, setHovered] = useState(null);
  const categories = [
    { label: "Watches", count: "12 Brands" },
    { label: "Jewelry", count: "8 Brands" },
    { label: "Fashion", count: "15 Brands" },
    { label: "Technology", count: "6 Brands" },
  ];
  const brands = [
    "Brand A",
    "Brand B",
    "Brand C",
    "Brand D",
    "Brand E",
    "Brand F",
  ];
  return (
    <section style={{ background: "#F0F4FF", padding: "80px 80px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: 48,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 400,
              color: "#6685FF",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Our Portfolio
          </div>
          <h2
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "#0038FF",
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Brands We Represent
          </h2>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {categories.map((c) => (
            <div
              key={c.label}
              onMouseEnter={() => setHovered(c.label)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === c.label ? "#0038FF" : "#FFFFFF",
                color: hovered === c.label ? "#FFFFFF" : "#0038FF",
                border: "0.5px solid #B3C5FF",
                borderRadius: 28,
                padding: "8px 20px",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {c.label}
            </div>
          ))}
          <div
            style={{
              background: "transparent",
              color: "#6685FF",
              border: "0.5px solid #B3C5FF",
              borderRadius: 28,
              padding: "8px 20px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            All Brands
          </div>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
          marginBottom: 48,
        }}
      >
        {categories.map((cat) => (
          <div
            key={cat.label}
            style={{
              background: "#FFFFFF",
              borderRadius: 12,
              border: "0.5px solid #B3C5FF",
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            <IllustrationPlaceholder height={180} />
            <div style={{ padding: "20px 24px" }}>
              <div
                style={{
                  fontSize: 11,
                  color: "#6685FF",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                {cat.count}
              </div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#0038FF",
                  marginBottom: 16,
                }}
              >
                {cat.label}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#0038FF",
                  cursor: "pointer",
                }}
              >
                <span>Explore Brands</span>
                <svg
                  width="14"
                  height="14"
                  fill="none"
                  stroke="#0038FF"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: 12,
          border: "0.5px solid #B3C5FF",
          padding: "32px 48px",
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 400,
            color: "#6685FF",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 24,
            textAlign: "center",
          }}
        >
          Featured Brands
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          {brands.map((b) => (
            <div
              key={b}
              style={{
                border: "1.5px solid #B3C5FF",
                borderRadius: 8,
                padding: "12px 24px",
                fontSize: 12,
                color: "#B3C5FF",
                fontWeight: 600,
                letterSpacing: "0.06em",
              }}
            >
              {b.toUpperCase()}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      brand: "Luxury Brand A",
      quote:
        "Trafalgar has been an exceptional partner — their deep market knowledge and customer relationships are unmatched in the region.",
      role: "Regional Director",
    },
    {
      brand: "Luxury Brand B",
      quote:
        "Working with Trafalgar opened new doors for us in the Middle East market. Their professionalism and retail expertise are outstanding.",
      role: "CEO",
    },
    {
      brand: "Luxury Brand C",
      quote:
        "We have trusted Trafalgar for over two decades. Their commitment to the luxury experience mirrors our own brand values perfectly.",
      role: "Head of Retail",
    },
  ];
  return (
    <section style={{ background: "#F0F4FF", padding: "80px 80px" }}>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 400,
            color: "#3038FF",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          Why Brands Choose Us
        </div>
        <h2
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: "#3038FF",
            lineHeight: 1.15,
            margin: 0,
          }}
        >
          What Our Partners Say
        </h2>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
        }}
      >
        {testimonials.map((item) => (
          <div
            key={item.brand}
            style={{
              background: "#FFFFFF",
              borderRadius: 12,
              border: "0.5px solid rgba(255,255,255,0.2)",
              padding: "32px",
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#3038FF",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Partner
            </div>
            <div
              style={{
                border: "1.5px solid #B3C5FF",
                borderRadius: 6,
                padding: "6px 14px",
                fontSize: 11,
                color: "#3038FF",
                fontWeight: 500,
                display: "inline-block",
                marginBottom: 24,
              }}
            >
              {item.brand.toUpperCase()}
            </div>
            <p
              style={{
                fontSize: 15,
                color: "#3038FF",
                lineHeight: 1.7,
                margin: "0 0 24px",
              }}
            >
              "{item.quote}"
            </p>
            <div
              style={{
                borderTop: "0.5px solid #B3C5FF",
                paddingTop: 16,
              }}
            >
              <div style={{ fontSize: 12, color: "#3038FF" }}>
                {item.role}, {item.brand}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ConceptsSection() {
  const concepts = [
    {
      name: "Trafalgar",
      desc: "The flagship luxury destination offering the finest watches, jewelry and fashion.",
    },
    {
      name: "La Maison Du Luxe",
      desc: "A curated multi-brand boutique for the most discerning luxury enthusiasts.",
    },
    {
      name: "Time Vallée",
      desc: "An exclusive fine watchmaking salon bringing rare timepieces to the region.",
    },
    {
      name: "Options",
      desc: "A contemporary fashion concept featuring globally-recognized designer brands.",
    },
    {
      name: "Gait",
      desc: "A premium footwear and lifestyle destination for modern luxury shoppers.",
    },
  ];
  return (
    <section style={{ background: "#FFFFFF", padding: "80px 80px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: 48,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 400,
              color: "#6685FF",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Retail Concepts
          </div>
          <h2
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "#0038FF",
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Our Store Concepts
          </h2>
        </div>
        <Link
          to="/concepts"
          style={{
            border: "1.5px solid #0038FF",
            color: "#0038FF",
            borderRadius: 28,
            padding: "10px 24px",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            textDecoration: "none",
          }}
        >
          Explore All Concepts
        </Link>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 16,
        }}
      >
        {concepts.map((c) => (
          <div
            key={c.name}
            style={{
              background: "#F0F4FF",
              borderRadius: 12,
              border: "0.5px solid #B3C5FF",
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            <IllustrationPlaceholder height={160} bgColor="#E0E9FF" />
            <div style={{ padding: "20px" }}>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#0038FF",
                  marginBottom: 8,
                }}
              >
                {c.name}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "#6685FF",
                  lineHeight: 1.6,
                  marginBottom: 16,
                }}
              >
                {c.desc}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#0038FF",
                }}
              >
                <span>Discover</span>
                <svg
                  width="12"
                  height="12"
                  fill="none"
                  stroke="#0038FF"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function StoreLocatorSection() {
  return (
    <section style={{ background: "#EEF3FF", padding: "80px 80px" }}>
      <div style={{ display: "flex", gap: 64, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 400,
              color: "#6685FF",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Store Locator
          </div>
          <h2
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "#0038FF",
              lineHeight: 1.15,
              margin: "0 0 24px",
            }}
          >
            Find a Store Near You
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "#0038FF",
              lineHeight: 1.8,
              marginBottom: 40,
              opacity: 0.75,
              maxWidth: 440,
            }}
          >
            With over 50 store locations across the region, a Trafalgar
            experience is always close by. Use our store locator to find the
            nearest boutique, check opening times and explore available brands.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              marginBottom: 32,
            }}
          >
            {["Country", "City", "Brand", "Category"].map((filter) => (
              <div
                key={filter}
                style={{ display: "flex", alignItems: "center", gap: 12 }}
              >
                <span style={{ fontSize: 13, color: "#6685FF", width: 80 }}>
                  {filter}
                </span>
                <div
                  style={{
                    flex: 1,
                    border: "0.5px solid #B3C5FF",
                    borderRadius: 8,
                    padding: "10px 16px",
                    background: "#FFFFFF",
                    fontSize: 14,
                    color: "#6685FF",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>Select {filter}</span>
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="#B3C5FF"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/store-locator"
            style={{
              background: "#0038FF",
              color: "#FFFFFF",
              borderRadius: 28,
              padding: "12px 28px",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              display: "inline-block",
              textDecoration: "none",
            }}
          >
            Find Stores
          </Link>
        </div>
        <div style={{ flex: 1.2 }}>
          <div
            style={{
              background: "#E0E9FF",
              borderRadius: 16,
              height: 420,
              border: "0.5px solid #B3C5FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 16,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${(i + 1) * 14}%`,
                  width: "0.5px",
                  background: "#B3C5FF",
                  opacity: 0.5,
                }}
              />
            ))}
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: `${(i + 1) * 17}%`,
                  height: "0.5px",
                  background: "#B3C5FF",
                  opacity: 0.5,
                }}
              />
            ))}
            {[
              [30, 35],
              [55, 50],
              [70, 30],
              [45, 65],
              [80, 55],
            ].map(([x, y], i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    background: "#0038FF",
                    borderRadius: "50% 50% 50% 0",
                    transform: "rotate(-45deg)",
                    border: "2px solid #FFFFFF",
                    boxShadow: "0 2px 8px rgba(0,56,255,0.3)",
                  }}
                />
              </div>
            ))}
            <div
              style={{
                position: "absolute",
                bottom: 16,
                right: 16,
                background: "#FFFFFF",
                borderRadius: 8,
                padding: "8px 16px",
                fontSize: 12,
                color: "#6685FF",
                border: "0.5px solid #B3C5FF",
              }}
            >
              Google Maps Integration
            </div>
            <svg
              width="48"
              height="48"
              fill="none"
              stroke="#0038FF"
              strokeWidth="1"
              viewBox="0 0 24 24"
              opacity={0.2}
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            <span style={{ fontSize: 12, color: "#6685FF", opacity: 0.5 }}>
              Interactive Store Map
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsSection() {
  const news = [
    {
      type: "News",
      date: "April 2025",
      title: "Trafalgar Opens New Flagship in Downtown Dubai",
      excerpt:
        "The new store marks a milestone in Trafalgar's regional expansion, featuring curated experiences across all luxury categories.",
    },
    {
      type: "Event",
      date: "March 2025",
      title: "Annual Luxury Gala: An Evening of Elegance",
      excerpt:
        "Join us for an exclusive evening celebrating the finest luxury brands and their stories, featuring live performances and product launches.",
    },
    {
      type: "News",
      date: "February 2025",
      title: "Trafalgar Partners with Global Fashion House",
      excerpt:
        "A new partnership announcement that brings one of the world's leading fashion brands exclusively to the Trafalgar portfolio.",
    },
  ];
  return (
    <section style={{ background: "#FFFFFF", padding: "80px 80px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: 48,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 400,
              color: "#6685FF",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Latest Updates
          </div>
          <h2
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "#0038FF",
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            News & Events
          </h2>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <div
            style={{
              border: "0.5px solid #B3C5FF",
              color: "#0038FF",
              borderRadius: 28,
              padding: "8px 20px",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Filter by Location
          </div>
          <Link
            to="/news-events"
            style={{
              border: "1.5px solid #0038FF",
              color: "#0038FF",
              borderRadius: 28,
              padding: "8px 20px",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            View All
          </Link>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
        }}
      >
        {news.map((n) => (
          <div
            key={n.title}
            style={{
              background: "#FFFFFF",
              borderRadius: 12,
              border: "0.5px solid #B3C5FF",
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            <IllustrationPlaceholder height={200} />
            <div style={{ padding: "24px" }}>
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  marginBottom: 16,
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    background: n.type === "Event" ? "#E0E9FF" : "#F0F4FF",
                    color: n.type === "Event" ? "#002ACC" : "#6685FF",
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: 4,
                    letterSpacing: "0.04em",
                  }}
                >
                  {n.type.toUpperCase()}
                </span>
                <span style={{ fontSize: 12, color: "#6685FF" }}>{n.date}</span>
              </div>
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#0038FF",
                  lineHeight: 1.3,
                  margin: "0 0 12px",
                }}
              >
                {n.title}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: "#0038FF",
                  lineHeight: 1.7,
                  margin: "0 0 24px",
                  opacity: 0.7,
                }}
              >
                {n.excerpt}
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#0038FF",
                }}
              >
                <span>Read More</span>
                <svg
                  width="14"
                  height="14"
                  fill="none"
                  stroke="#0038FF"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div
      style={{
        fontFamily: "'Roboto', sans-serif",
        background: "#FFFFFF",
        color: "#0038FF",
        minHeight: "100vh",
      }}
    >
      <Nav />
      <HeroSection />
      <WhatIsTrafalgar />
      <PortfolioSection />
      <TestimonialsSection />
      <ConceptsSection />
      <StoreLocatorSection />
      <NewsSection />
      <Footer />
    </div>
  );
}
