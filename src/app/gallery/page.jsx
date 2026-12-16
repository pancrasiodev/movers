'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import {
  Camera,
  X,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Truck,
  Box,
  Building2,
  Users,
  Warehouse,
  ArrowUpRight,
  Maximize2,
} from 'lucide-react'
import PreFooterSection from '../../components/home/PreFooterSection'

const galleryCategories = [
  'All Operations',
  'Residential Moving',
  'Corporate & Office',
  'Fleet & Highway Transit',
  'White-Glove Packing',
  'Storage & Warehousing',
  'Academy & Team',
]

const galleryItems = [
  {
    id: 1,
    category: 'Residential Moving',
    title: 'White-Glove Residential Relocation',
    location: 'Karen, Nairobi',
    src: '/images/crew-sofa-carry.webp',
    desc: 'Certified Magic Movers crew safely maneuvering and loading premium living room furniture with zero contact damage.',
  },
  {
    id: 2,
    category: 'White-Glove Packing',
    title: 'Precision Protective Blanket Wrapping',
    location: 'Runda, Nairobi',
    src: '/images/crew-blanket-wrapping.webp',
    desc: 'Each furniture piece is wrapped in multi-layered heavy-duty padded quilted moving blankets and secured with industrial cling film.',
  },
  {
    id: 3,
    category: 'Fleet & Highway Transit',
    title: 'Signature Branded Highway Lorry',
    location: 'Nairobi – Mombasa Corridor',
    src: '/images/hero-scenic-magic-lorry.webp',
    desc: 'Company-owned enclosed container lorry cruising across Kenya, equipped with real-time GPS tracking and hydraulic lift-gates.',
  },
  {
    id: 4,
    category: 'Corporate & Office',
    title: 'Zero-Downtime Corporate Relocation',
    location: 'Upper Hill Financial District',
    src: '/images/service-office-relocation.webp',
    desc: 'Systematic disconnection, anti-static crating, and weekend deployment for financial institution workstations and server equipment.',
  },
  {
    id: 5,
    category: 'Storage & Warehousing',
    title: 'Palletized Blue Security Storage Crates',
    location: 'Nairobi Central Depot',
    src: '/images/overview-crates-truck.webp',
    desc: 'Numbered, tamper-sealed, and climate-monitored private modular vaults inside our 24/7 guarded Nairobi facility.',
  },
  {
    id: 6,
    category: 'Residential Moving',
    title: 'Suburban Gated Residence Arrival',
    location: 'Lavington, Nairobi',
    src: '/images/crew-residential-arrival.webp',
    desc: 'Punctual on-site arrival with floor runner guards installed before the first piece of cargo is offloaded.',
  },
  {
    id: 7,
    category: 'White-Glove Packing',
    title: 'Heavy Cargo & Container Stacking',
    location: 'Industrial Area Hub',
    src: '/images/crew-truck-loading.webp',
    desc: 'Systematic volumetric stacking ensuring even weight distribution, zero box collapse, and maximum cargo security in transit.',
  },
  {
    id: 8,
    category: 'Fleet & Highway Transit',
    title: 'Nationwide Highway Convoy at Sunset',
    location: 'Great Rift Valley Highway',
    src: '/images/hero-convoy-sunset-hd.webp',
    desc: 'Dedicated long-distance inter-county transit moving families and businesses safely from Nairobi to Eldoret and Kisumu.',
  },
  {
    id: 9,
    category: 'Academy & Team',
    title: 'The Permanent Certified Magic Crew',
    location: 'Magic Movers Headquarters',
    src: '/images/crew-team-truck.webp',
    desc: 'Our full-time, vetted, background-checked movers trained through rigorous protocols at the Magic Moving Academy.',
  },
  {
    id: 10,
    category: 'White-Glove Packing',
    title: 'Timber Crating for Delicate Fine Art',
    location: 'Westlands, Nairobi',
    src: '/images/crew-carpentry-tools.webp',
    desc: 'Custom-tailored wooden cases built on-site with high-density EVA foam lining for grand pianos, mirrors, and sculptures.',
  },
  {
    id: 11,
    category: 'Corporate & Office',
    title: 'Commercial Fleet Haulage & Distribution',
    location: 'Nairobi Central Business District',
    src: '/images/crew-delicate-wrap.webp',
    desc: 'Dedicated logistical support for retail fit-outs, exhibition spaces, and regional enterprise store expansions.',
  },
  {
    id: 12,
    category: 'Academy & Team',
    title: 'Master Craftsman & Disassembly Drills',
    location: 'Logistics Command Center',
    src: '/images/crew-office-dispatch.webp',
    desc: '24/7 centralized dispatch tracking route progress, transit permits, weather forecasts, and client communications.',
  },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All Operations')
  const [selectedImage, setSelectedImage] = useState(null)

  const filteredItems = galleryItems.filter((item) => {
    if (activeCategory === 'All Operations') return true
    return item.category === activeCategory
  })

  return (
    <div className="gallery-page-wrapper">
      {/* ── 1. Hero Section ── */}
      <section className="gallery-hero-section">
        <div className="gallery-hero-container">
          {/* Heading */}
          <h1 className="gallery-hero-title">
            Behind the scenes of Kenya’s<br />
            finest relocations
          </h1>

          <p className="gallery-hero-desc">
            Explore authentic moments from 25,000+ moves across Nairobi and all 47 counties. Every photograph represents our certified full-time crew, custom timber crating, and company-owned fleet in action.
          </p>

          {/* Category Filter Tabs */}
          <div className="gallery-filter-bar">
            {galleryCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. Gallery Masonry / Grid Stage ── */}
      <section className="gallery-grid-section">
        <div className="gallery-grid-container">
          <div className="gallery-masonry-grid">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="gallery-grid-card"
                onClick={() => setSelectedImage(item)}
                role="button"
                tabIndex={0}
                aria-label={`Enlarge photo: ${item.title}`}
              >
                <div className="card-image-wrap">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="gallery-card-img"
                    loading="lazy"
                  />

                  {/* Subtle Enlarge Indicator on Hover */}
                  <div className="card-enlarge-pill">
                    <Maximize2 size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Operational Highlights Strip ── */}
      <section className="gallery-stats-section">
        <div className="gallery-stats-container">
          <div className="gallery-stats-grid">
            <div className="stat-card">
              <span className="stat-number">25,000+</span>
              <span className="stat-title">Completed Moves</span>
              <p className="stat-desc">Carefully relocated households and executive corporate headquarters since 2011.</p>
            </div>
            <div className="stat-card">
              <span className="stat-number">47</span>
              <span className="stat-title">Counties Covered</span>
              <p className="stat-desc">Nationwide highway operations connecting Nairobi, Mombasa, Kisumu, Nakuru, and beyond.</p>
            </div>
            <div className="stat-card">
              <span className="stat-number">100%</span>
              <span className="stat-title">Company-Owned Fleet</span>
              <p className="stat-desc">Clean, carpeted, closed-body trucks with GPS tracking and hydraulic lift-gates.</p>
            </div>
            <div className="stat-card">
              <span className="stat-number">99.8%</span>
              <span className="stat-title">Zero-Damage Record</span>
              <p className="stat-desc">Backed by comprehensive Goods-in-Transit insurance on every single trip.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Lightbox Modal ── */}
      {selectedImage && (
        <div
          className="gallery-lightbox-backdrop"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="gallery-lightbox-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setSelectedImage(null)}
              aria-label="Close photo preview"
            >
              <X size={20} />
            </button>

            <div className="lightbox-image-wrap">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="lightbox-img"
              />
            </div>

            <div className="lightbox-caption-col">
              <div className="lightbox-category-tag">{selectedImage.category}</div>
              <h2 className="lightbox-title">{selectedImage.title}</h2>
              <span className="lightbox-location">📍 {selectedImage.location}</span>
              <p className="lightbox-desc">{selectedImage.desc}</p>
              <div className="lightbox-actions">
                <Link href="/quote/" className="btn-lightbox-quote">
                  <span>Get Quote for this Service</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 5. PreFooter Section ── */}
      <PreFooterSection />

      <style jsx>{`
        .gallery-page-wrapper {
          width: 100%;
          background: #EAF3FC;
          color: #0D1117;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          overflow-x: hidden;
        }

        /* ── 1. Hero Section ── */
        .gallery-hero-section {
          width: 100%;
          padding: 130px 24px 40px;
          text-align: center;
          box-sizing: border-box;
        }

        .gallery-hero-container {
          max-width: 1140px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .gallery-hero-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.8rem, 5.5vw, 4.6rem);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: #0D1117;
          margin: 0 auto 20px;
          max-width: 900px;
        }

        .gallery-hero-desc {
          font-size: clamp(15px, 1.2vw, 17px);
          line-height: 1.6;
          color: #4B5563;
          max-width: 680px;
          margin: 0 auto 36px;
        }

        /* Filter Bar */
        .gallery-filter-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
          max-width: 960px;
        }

        .filter-btn {
          background: #FFFFFF;
          border: 1px solid rgba(1, 128, 212, 0.14);
          border-radius: 9999px;
          padding: 8px 18px;
          font-size: 13.5px;
          font-weight: 500;
          color: #374151;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .filter-btn:hover {
          border-color: #0180D4;
          color: #0180D4;
          transform: translateY(-1px);
        }

        .filter-btn.active {
          background: #0180D4;
          color: #FFFFFF;
          border-color: #0180D4;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.25);
        }

        /* ── 2. Gallery Grid Stage ── */
        .gallery-grid-section {
          width: 100%;
          padding: 24px 24px 80px;
          box-sizing: border-box;
        }

        .gallery-grid-container {
          max-width: 1280px;
          margin: 0 auto;
        }

        .gallery-masonry-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .gallery-grid-card {
          border-radius: 20px;
          overflow: hidden;
          background: #FFFFFF;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          border: none;
          cursor: pointer;
          position: relative;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
        }

        .gallery-grid-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 36px rgba(1, 128, 212, 0.16);
        }

        .card-image-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 11;
          height: auto;
          overflow: hidden;
          background: #E2E8F0;
        }

        .gallery-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .gallery-grid-card:hover .gallery-card-img {
          transform: scale(1.05);
        }

        .card-enlarge-pill {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 2;
          width: 36px;
          height: 36px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(8px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0180D4;
          opacity: 0;
          transform: scale(0.85);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .gallery-grid-card:hover .card-enlarge-pill {
          opacity: 1;
          transform: scale(1);
        }

        /* ── 3. Operational Highlights Strip ── */
        .gallery-stats-section {
          width: 100%;
          padding: 30px 24px 80px;
          box-sizing: border-box;
        }

        .gallery-stats-container {
          max-width: 1280px;
          margin: 0 auto;
        }

        .gallery-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .stat-card {
          background: #FFFFFF;
          border: none;
          border-radius: 20px;
          padding: 34px 26px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
          display: flex;
          flex-direction: column;
          gap: 8px;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(1, 128, 212, 0.1);
        }

        .stat-number {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 42px;
          line-height: 1;
          color: #0180D4;
        }

        .stat-title {
          font-size: 15px;
          font-weight: 600;
          color: #0D1117;
        }

        .stat-desc {
          font-size: 13px;
          line-height: 1.5;
          color: #64748B;
          margin: 0;
        }

        /* ── 4. Lightbox Modal ── */
        .gallery-lightbox-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(4, 16, 32, 0.85);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          box-sizing: border-box;
          animation: lightboxFadeIn 0.25s ease;
        }

        @keyframes lightboxFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .gallery-lightbox-modal {
          background: #FFFFFF;
          border-radius: 24px;
          overflow: hidden;
          max-width: 1040px;
          width: 100%;
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          position: relative;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .lightbox-close-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 10;
          width: 36px;
          height: 36px;
          border-radius: 9999px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          background: #FFFFFF;
          color: #0D1117;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s;
        }

        .lightbox-close-btn:hover {
          background: #F1F5F9;
        }

        .lightbox-image-wrap {
          width: 100%;
          height: 100%;
          min-height: 480px;
          background: #000000;
        }

        .lightbox-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .lightbox-caption-col {
          padding: 48px 36px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 12px;
        }

        .lightbox-category-tag {
          font-size: 12px;
          font-weight: 600;
          color: #0180D4;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .lightbox-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 32px;
          line-height: 1.15;
          color: #0D1117;
          margin: 0;
        }

        .lightbox-location {
          font-size: 13.5px;
          color: #64748B;
          font-weight: 500;
        }

        .lightbox-desc {
          font-size: 14.5px;
          line-height: 1.6;
          color: #475569;
          margin: 8px 0 16px;
        }

        .btn-lightbox-quote {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0180D4;
          color: #FFFFFF;
          padding: 12px 24px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          width: fit-content;
          transition: background 0.2s, transform 0.2s;
        }

        .btn-lightbox-quote:hover {
          background: #0066B8;
          transform: translateY(-1px);
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .gallery-masonry-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .gallery-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .gallery-lightbox-modal {
            grid-template-columns: 1fr;
            max-height: 90vh;
            overflow-y: auto;
          }
          .lightbox-image-wrap {
            min-height: 320px;
          }
        }

        @media (max-width: 640px) {
          .gallery-hero-section {
            padding: 100px 16px 30px;
          }
          .gallery-masonry-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .gallery-stats-grid {
            grid-template-columns: 1fr;
          }
          .card-landscape .card-image-wrap,
          .card-portrait .card-image-wrap {
            height: 280px;
          }
        }
      `}</style>
    </div>
  )
}
