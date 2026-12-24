
"use client";

import { useState } from "react";
import Link from "next/link";

const templates = [
  {
    id: 1,
    title: "Dental, Medical & Aesthetic",
    category: "Healthcare",
    description:
      "An elegant and luxurious website for modern healthcare and aesthetic clinics.",
    href: "/DentalMedicalAestheticClinics",
    image: "/templates/dental.webp",
    color: "#193d35",
    ready: true,
  },
  {
    id: 2,
    title: "Real Estate",
    category: "Business",
    description:
      "Showcase exceptional properties with a sophisticated real estate experience.",
    href: "/real-estate",
    image: "/templates/real-estate.webp",
    color: "#8c7961",
    ready: false,
  },
  {
    id: 3,
    title: "Restaurant & Café",
    category: "Hospitality",
    description:
      "A cinematic dining website designed to turn visitors into customers.",
    href: "/restaurant",
    image: "/templates/restaurant.webp",
    color: "#793f32",
    ready: false,
  },
  {
    id: 4,
    title: "Beauty & Salon",
    category: "Lifestyle",
    description:
      "A refined website for beauty salons, spas and personal care businesses.",
    href: "/beauty",
    image: "/templates/beauty.webp",
    color: "#a87983",
    ready: false,
  },
  {
    id: 5,
    title: "Fitness & Gym",
    category: "Lifestyle",
    description:
      "A bold and energetic landing page for gyms and fitness professionals.",
    href: "/fitness",
    image: "/templates/fitness.webp",
    color: "#303638",
    ready: false,
  },
  {
    id: 6,
    title: "Digital Agency",
    category: "Business",
    description:
      "A modern digital experience for creative agencies and technology companies.",
    href: "/digital-agency",
    image: "/templates/digital-agency.webp",
    color: "#454477",
    ready: false,
  },
  {
    id: 7,
    title: "Law Firm",
    category: "Business",
    description:
      "A distinguished professional website that communicates trust and expertise.",
    href: "/law-firm",
    image: "/templates/law-firm.webp",
    color: "#23364b",
    ready: false,
  },
  {
    id: 8,
    title: "Education & Coaching",
    category: "Education",
    description:
      "An engaging landing page for academies, educators and online coaches.",
    href: "/education",
    image: "/templates/education.webp",
    color: "#647a9b",
    ready: false,
  },
  {
    id: 9,
    title: "Construction & Interior",
    category: "Business",
    description:
      "An architectural website for construction companies and interior designers.",
    href: "/construction",
    image: "/templates/construction.webp",
    color: "#807465",
    ready: false,
  },
  {
    id: 10,
    title: "Hotel & Resort",
    category: "Hospitality",
    description:
      "An immersive luxury website for hotels, resorts and travel destinations.",
    href: "/hotel",
    image: "/templates/hotel.webp",
    color: "#567a71",
    ready: false,
  },
];

const categories = [
  "All Templates",
  "Healthcare",
  "Business",
  "Hospitality",
  "Lifestyle",
  "Education",
];

function Arrow({ diagonal = false }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {diagonal ? (
        <path d="M6 18L18 6M6 6h12v12" />
      ) : (
        <path d="M3 12h17m-7-7 7 7-7 7" />
      )}
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </svg>
  );
}

function TemplateCard({ template, index }) {
  const content = (
    <>
      <div
        className="template-preview"
        style={{ backgroundColor: template.color }}
      >
        <div className="preview-placeholder">
          <span>WEBSITE COLLECTION</span>
          <h3>{template.title}</h3>
          <div className="placeholder-line" />
          <small>Premium Landing Page</small>
        </div>

        <img
          src={template.image}
          alt={`${template.title} website preview`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />

        <div className="preview-overlay" />

        <span className="template-number">
          {String(template.id).padStart(2, "0")}
        </span>

        <span className="template-status">
          <span className={template.ready ? "dot live" : "dot"} />
          {template.ready ? "Available" : "Coming Soon"}
        </span>

        <div className="preview-arrow">
          <Arrow diagonal />
        </div>
      </div>

      <div className="template-info">
        <span className="template-category">
          {template.category}
        </span>

        <h2>{template.title}</h2>

        <p>{template.description}</p>

        <div className="card-bottom">
          <span className="responsive-label">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M12 17v4m-5 0h10" />
            </svg>
            Responsive Design
          </span>

          <span className="view-link">
            {template.ready ? "View Template" : "Coming Soon"}
            <Arrow />
          </span>
        </div>
      </div>
    </>
  );

  return template.ready ? (
    <Link
      href={template.href}
      className="template-card"
      style={{ "--delay": `${index * 80}ms` }}
    >
      {content}
    </Link>
  ) : (
    <article
      className="template-card pending-card"
      style={{ "--delay": `${index * 80}ms` }}
    >
      {content}
    </article>
  );
}

export default function Home() {
  const [category, setCategory] = useState("All Templates");
  const [search, setSearch] = useState("");

  const filteredTemplates = templates.filter((template) => {
    const categoryMatch =
      category === "All Templates" ||
      template.category === category;

    const searchMatch = `${template.title} ${template.category} ${template.description}`
      .toLowerCase()
      .includes(search.toLowerCase().trim());

    return categoryMatch && searchMatch;
  });

  return (
    <main className="gallery-page">
      {/* NAVBAR */}

      <header className="gallery-navbar">
        <div className="nav-container">
          <Link href="/" className="gallery-logo">
            <div className="logo-icon">
              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M3 9h18M10 9v12" />
              </svg>
            </div>

            <div>
              <strong>Template Studio.</strong>
              <small>DESIGN WITHOUT LIMITS</small>
            </div>
          </Link>

          <a href="#templates" className="nav-button">
            Explore Templates <Arrow diagonal />
          </a>
        </div>
      </header>

      {/* HERO */}

      <section className="gallery-hero">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />

        <div className="gallery-container hero-content">
          <div className="collection-label">
            <span />
            THE PREMIUM COLLECTION
          </div>

          <h1>
            Beautiful websites.
            <br />
            <em>Endless possibilities.</em>
          </h1>

          <p>
            Discover a curated collection of premium landing pages,
            thoughtfully designed for ambitious businesses and
            modern brands.
          </p>

          <a href="#templates" className="hero-button">
            Explore all templates <Arrow />
          </a>

          <div className="hero-features">
            <span>✓ Premium Designs</span>
            <span>✓ Fully Responsive</span>
            <span>✓ Modern Experiences</span>
          </div>
        </div>
      </section>

      {/* TEMPLATE COLLECTION */}

      <section className="gallery-section" id="templates">
        <div className="gallery-container">
          <div className="collection-heading">
            <div>
              <div className="section-label">
                DESIGNED TO IMPRESS
              </div>

              <h2>Explore the collection.</h2>

              <p>
                Find a website design that reflects your business.
              </p>
            </div>

            <div className="template-count">
              <strong>{templates.length}</strong>
              <span>Premium Templates</span>
            </div>
          </div>

          {/* SEARCH AND FILTERS */}

          <div className="filter-bar">
            <div className="category-filters">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={category === item ? "active" : ""}
                  aria-pressed={category === item}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="search-box">
              <SearchIcon />

              <input
                type="search"
                placeholder="Search templates..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search templates"
              />
            </div>
          </div>

          <div className="results-label">
            Showing {filteredTemplates.length} of {templates.length} templates
          </div>

          {/* ALL TEN TEMPLATE CARDS */}

          <div className="template-grid">
            {filteredTemplates.map((template, index) => (
              <TemplateCard
                key={template.id}
                template={template}
                index={index}
              />
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="empty-state">
              <SearchIcon />
              <h3>No templates found</h3>
              <p>Try a different search or category.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All Templates");
                }}
              >
                View all templates
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}

      <footer className="gallery-footer">
        <div className="gallery-container footer-inner">
          <div>
            <h3>Template Studio.</h3>
            <p>Thoughtfully designed. Beautifully built.</p>
          </div>

          <span>
            © {new Date().getFullYear()} Template Studio.
          </span>

          <a href="#templates">
            Explore Collection <Arrow diagonal />
          </a>
        </div>
      </footer>

      {/* COMPLETE CSS */}

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap");

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
        }

        .gallery-page,
        .gallery-page * {
          box-sizing: border-box;
        }

        .gallery-page {
          background: #f7f6f2;
          color: #192820;
          font-family: "DM Sans", sans-serif;
          min-height: 100vh;
        }

        .gallery-page h1,
        .gallery-page h2,
        .gallery-page h3,
        .gallery-page p {
          margin: 0;
        }

        .gallery-page a {
          text-decoration: none;
          color: inherit;
        }

        .gallery-page button,
        .gallery-page input {
          font-family: inherit;
        }

        .gallery-page button {
          cursor: pointer;
        }

        .gallery-container {
          width: min(1440px, 90%);
          margin: 0 auto;
        }

        /* NAVBAR */

        .gallery-navbar {
          background: #fff;
          border-bottom: 1px solid #e8e8e2;
        }

        .nav-container {
          width: min(1500px, 92%);
          height: 85px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .gallery-logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: #193d35;
          color: #e0c79a;
          display: grid;
          place-items: center;
        }

        .gallery-logo strong {
          display: block;
          font-size: 21px;
          letter-spacing: -1px;
        }

        .gallery-logo small {
          display: block;
          font-size: 8px;
          letter-spacing: 2px;
          color: #8c8e83;
          margin-top: 4px;
        }

        .nav-button {
          display: flex;
          align-items: center;
          gap: 20px;
          background: #193d35;
          color: white !important;
          padding: 14px 20px;
          border-radius: 7px;
          font-size: 13px;
          transition: background 0.3s;
        }

        .nav-button:hover {
          background: #315c50;
        }

        /* HERO */

        .gallery-hero {
          position: relative;
          overflow: hidden;
          background: #142d26;
          color: white;
          padding: 110px 0 100px;
          isolation: isolate;
        }

        .gallery-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background-image:
            linear-gradient(#ffffff05 1px, transparent 1px),
            linear-gradient(90deg, #ffffff05 1px, transparent 1px);
          background-size: 70px 70px;
        }

        .hero-glow {
          position: absolute;
          width: 450px;
          height: 450px;
          border-radius: 50%;
          filter: blur(120px);
          z-index: -1;
          pointer-events: none;
        }

        .glow-one {
          background: #b9a37425;
          top: -180px;
          right: 0;
        }

        .glow-two {
          background: #487c6240;
          bottom: -220px;
          left: 0;
        }

        .hero-content {
          text-align: center;
          animation: galleryFadeUp 0.9s ease both;
        }

        .collection-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #d5ba8640;
          background: #ffffff07;
          padding: 10px 17px;
          border-radius: 30px;
          font-size: 10px;
          letter-spacing: 2px;
          color: #e0c79a;
          margin-bottom: 28px;
        }

        .collection-label span {
          width: 6px;
          height: 6px;
          background: #d5ba86;
          border-radius: 50%;
        }

        .gallery-hero h1 {
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(48px, 6vw, 95px);
          line-height: 1.12;
          font-weight: 400;
          letter-spacing: -3px;
        }

        .gallery-hero h1 em {
          color: #d5ba86;
          font-weight: 400;
        }

        .gallery-hero p {
          max-width: 610px;
          margin: 27px auto 32px;
          font-size: 16px;
          line-height: 1.85;
          color: #c2d0c7;
        }

        .hero-button {
          display: inline-flex;
          align-items: center;
          gap: 30px;
          background: #d5ba86;
          color: #142d26 !important;
          padding: 18px 27px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 700;
          transition: transform 0.3s, background 0.3s;
        }

        .hero-button:hover {
          transform: translateY(-4px);
          background: #e7cfa2;
        }

        .hero-features {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 25px;
          color: #b5c7bb;
          font-size: 12px;
          margin-top: 30px;
        }

        /* COLLECTION */

        .gallery-section {
          padding: 80px 0 100px;
          scroll-margin-top: 20px;
        }

        .collection-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 25px;
          margin-bottom: 40px;
        }

        .section-label {
          font-size: 10px;
          letter-spacing: 2.5px;
          font-weight: 700;
          color: #9c8359;
          margin-bottom: 15px;
        }

        .collection-heading h2 {
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(34px, 4vw, 56px);
          font-weight: 400;
          letter-spacing: -1.5px;
        }

        .collection-heading p {
          color: #777e75;
          font-size: 14px;
          margin-top: 13px;
        }

        .template-count {
          text-align: right;
          flex-shrink: 0;
        }

        .template-count strong {
          display: block;
          font-family: "Playfair Display", Georgia, serif;
          font-size: 46px;
          font-weight: 400;
          color: #193d35;
        }

        .template-count span {
          font-size: 12px;
          color: #777e75;
        }

        /* FILTERS */

        .filter-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 20px 0;
          border-top: 1px solid #dedfd7;
          border-bottom: 1px solid #dedfd7;
        }

        .category-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .category-filters button {
          border: 1px solid #e1e3dc;
          border-radius: 7px;
          background: #fff;
          color: #687269;
          padding: 10px 15px;
          font-size: 12px;
          transition: all 0.25s;
        }

        .category-filters button:hover,
        .category-filters button.active {
          background: #193d35;
          border-color: #193d35;
          color: #fff;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #fff;
          border: 1px solid #dedfd7;
          border-radius: 7px;
          padding: 12px 15px;
          color: #818b81;
        }

        .search-box input {
          background: transparent;
          border: none;
          outline: none;
          width: 175px;
          font-size: 13px;
          color: #192820;
        }

        .results-label {
          margin: 25px 0;
          color: #81877d;
          font-size: 12px;
        }

        /* TEMPLATE CARDS */

        .template-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
        }

        .template-card {
          display: flex;
          flex-direction: column;
          min-width: 0;
          background: white;
          border: 1px solid #e5e6df;
          border-radius: 15px;
          overflow: hidden;
          transition:
            transform 0.4s,
            box-shadow 0.4s,
            border-color 0.4s;
          animation: galleryFadeUp 0.65s ease both;
          animation-delay: var(--delay, 0ms);
        }

        .template-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 45px #193d3512;
          border-color: #c2ad86;
        }

        .template-preview {
          height: 260px;
          position: relative;
          overflow: hidden;
          color: white;
          isolation: isolate;
        }

        .template-preview > img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          transition: transform 0.7s ease;
        }

        .template-card:hover .template-preview > img {
          transform: scale(1.06);
        }

        .preview-placeholder {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 35px;
          background: linear-gradient(
            135deg,
            #ffffff0a,
            #00000030
          );
        }

        .preview-placeholder > span {
          font-size: 8px;
          letter-spacing: 2.5px;
          color: #ffffffa0;
          margin-bottom: 15px;
        }

        .preview-placeholder h3 {
          font-family: "Playfair Display", Georgia, serif;
          font-size: 32px;
          font-weight: 400;
          line-height: 1.2;
        }

        .placeholder-line {
          width: 40px;
          height: 1px;
          background: #d5ba86;
          margin: 17px 0;
        }

        .preview-placeholder small {
          font-size: 10px;
          letter-spacing: 1px;
          color: #ffffffa0;
        }

        .preview-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            #00000030,
            transparent 40%,
            #00000020
          );
          pointer-events: none;
        }

        .template-number {
          position: absolute;
          top: 16px;
          left: 16px;
          border: 1px solid #ffffff50;
          background: #00000025;
          backdrop-filter: blur(10px);
          border-radius: 5px;
          padding: 7px 10px;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .template-status {
          position: absolute;
          top: 16px;
          right: 16px;
          display: flex;
          align-items: center;
          gap: 6px;
          background: #ffffffed;
          color: #27372c;
          border-radius: 30px;
          padding: 7px 11px;
          font-size: 10px;
          font-weight: 600;
        }

        .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #bba06d;
        }

        .dot.live {
          background: #2d9361;
        }

        .preview-arrow {
          position: absolute;
          bottom: 17px;
          right: 17px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #ffffffea;
          color: #193d35;
          display: grid;
          place-items: center;
          transition: transform 0.3s;
        }

        .template-card:hover .preview-arrow {
          transform: rotate(8deg) scale(1.1);
        }

        .pending-card .preview-arrow {
          display: none;
        }

        .template-info {
          padding: 25px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .template-category {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1.7px;
          font-weight: 700;
          color: #9c8359;
          margin-bottom: 12px;
        }

        .template-info h2 {
          font-size: 21px;
          font-weight: 600;
          letter-spacing: -0.6px;
          line-height: 1.35;
        }

        .template-info p {
          font-size: 13px;
          line-height: 1.8;
          color: #747c73;
          margin: 13px 0 22px;
        }

        .card-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          border-top: 1px solid #ebede7;
          padding-top: 18px;
          margin-top: auto;
        }

        .responsive-label {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 10px;
          color: #858e83;
        }

        .view-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #193d35;
          font-size: 12px;
          font-weight: 700;
        }

        .view-link svg {
          width: 17px;
          transition: transform 0.3s;
        }

        .template-card:hover .view-link svg {
          transform: translateX(4px);
        }

        .pending-card .view-link {
          color: #a18c68;
        }

        .pending-card .view-link svg {
          display: none;
        }

        /* EMPTY SEARCH */

        .empty-state {
          padding: 70px 20px;
          text-align: center;
          border: 1px dashed #cbd0c6;
          border-radius: 15px;
        }

        .empty-state > svg {
          width: 35px;
          height: 35px;
          color: #9c8359;
          margin-bottom: 15px;
        }

        .empty-state h3 {
          font-size: 22px;
        }

        .empty-state p {
          color: #777e75;
          font-size: 14px;
          margin: 12px 0 20px;
        }

        .empty-state button {
          border: none;
          border-radius: 6px;
          background: #193d35;
          color: white;
          padding: 12px 20px;
        }

        /* FOOTER */

        .gallery-footer {
          background: #142d26;
          color: white;
          padding: 45px 0;
        }

        .footer-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .footer-inner h3 {
          font-size: 21px;
          font-weight: 500;
        }

        .footer-inner p {
          color: #a8baaf;
          font-size: 12px;
          margin-top: 8px;
        }

        .footer-inner > span {
          color: #a8baaf;
          font-size: 11px;
        }

        .footer-inner > a {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #d5ba86;
          font-size: 12px;
        }

        @keyframes galleryFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* TABLET */

        @media (max-width: 1100px) {
          .template-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .filter-bar {
            flex-direction: column;
            align-items: stretch;
          }

          .search-box input {
            width: 100%;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .nav-container {
            height: 75px;
          }

          .gallery-logo strong {
            font-size: 17px;
          }

          .gallery-logo small {
            font-size: 7px;
            letter-spacing: 1px;
          }

          .logo-icon {
            width: 38px;
            height: 38px;
          }

          .nav-button {
            font-size: 10px;
            padding: 10px 12px;
            gap: 5px;
          }

          .nav-button svg {
            width: 14px;
          }

          .gallery-hero {
            padding: 75px 0 65px;
          }

          .gallery-hero h1 {
            font-size: 46px;
            letter-spacing: -2px;
          }

          .gallery-hero p {
            font-size: 14px;
          }

          .hero-features {
            gap: 12px;
            font-size: 10px;
          }

          .gallery-section {
            padding: 55px 0 65px;
          }

          .collection-heading {
            align-items: flex-start;
          }

          .collection-heading h2 {
            font-size: 33px;
          }

          .template-count strong {
            font-size: 35px;
          }

          .template-count span {
            font-size: 9px;
          }

          .category-filters {
            gap: 6px;
          }

          .category-filters button {
            padding: 9px 11px;
            font-size: 11px;
          }

          .template-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .template-preview {
            height: 245px;
          }

          .template-info {
            padding: 22px;
          }

          .footer-inner {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery-page *,
          .gallery-page *::before,
          .gallery-page *::after {
            animation: none !important;
            transition: none !important;
          }

          html {
            scroll-behavior: auto;
          }
        }
      `}</style>
    </main>
  );
}
