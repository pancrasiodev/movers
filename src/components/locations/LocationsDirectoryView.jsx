'use client'
import React from 'react'
import Link from 'next/link'
import {
  MapPin,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  Star,
  CheckCircle2,
  Phone,
  Compass,
  ChevronRight,
} from 'lucide-react'

const locationsDirectory = [
  {
    slug: '/movers-in-nairobi',
    name: 'Nairobi City & Environs',
    badge: 'Primary Metro Hub',
    heroStats: '15,000+ Moves · 45 Mins Dispatch',
    description:
      'Premier white-glove house and office moving across Westlands, Kilimani, Karen, Kileleshwa, Runda, Muthaiga, and all Nairobi estates.',
    estates: ['Westlands', 'Kilimani', 'Karen', 'Lavington', 'Runda', 'South C', 'Parklands', 'Buruburu'],
    image: '/images/hero-magic-fleet-hd.webp',
  },
  {
    slug: '/movers-in-kiambu',
    name: 'Kiambu County',
    badge: 'Gated Communities',
    heroStats: '6,500+ Moves · 80+ Gated Estates',
    description:
      'Specialized residential moving for Ruaka, Kiambu Road villas, Fourways Junction, Ruiru, Kikuyu, and Limuru with strict estate gate clearance.',
    estates: ['Ruaka', 'Kiambu Road', 'Ruiru', 'Kikuyu', 'Limuru', 'Membley', 'Kahawa Sukari', 'Edenville'],
    image: '/images/hero-scenic-magic-lorry.webp',
  },
  {
    slug: '/movers-in-thika',
    name: 'Thika & Thika Greens',
    badge: 'Industrial & Villa Corridor',
    heroStats: '3,800+ Moves · Superhighway Fleet',
    description:
      'Reliable house relocations in Section 9, Landless, Ngoingwa, and luxury golf villa moving in Thika Greens with custom timber crating.',
    estates: ['Thika Greens', 'Section 9', 'Ngoingwa', 'Landless', 'Juja', 'Makongeni', 'Kenyatta Road', 'Kenol'],
    image: '/images/hero-convoy-sunset-hd.webp',
  },
  {
    slug: '/movers-in-kenya',
    name: 'Nationwide Kenya (All 47 Counties)',
    badge: 'Inter-County Long Distance',
    heroStats: '25,000+ Moves · 47 Counties',
    description:
      'Highway transit connecting Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, Nanyuki, and beyond with real-time GPS tracking and full GIT insurance.',
    estates: ['Nairobi Corridor', 'Mombasa Highway', 'Western Corridor', 'Rift Valley', 'Mount Kenya', 'Lake Basin'],
    image: '/images/hero-convoy-sunset-hd.webp',
  },
]

export default function LocationsDirectoryView() {
  return (
    <div className="locations-index-root">
      {/* ── 1. MAGIC MOVING CINEMATIC LOCATION HERO STAGE (Matching our new hero design) ── */}
      <div className="magic-location-hero-stage">
        <section className="magic-location-hero-card">
          <div className="magic-location-hero-bg">
            <img
              src="/images/hero-convoy-sunset-hd.webp"
              alt="Magic Movers Locations Coverage across Kenya"
              className="magic-location-hero-img"
            />
            <div className="magic-location-hero-overlay" aria-hidden="true" />
          </div>

          <div className="magic-location-hero-container">
            <div className="magic-location-hero-bottom-row">
              <div className="magic-location-hero-text-col">
                {/* Breadcrumbs */}
                <nav className="magic-hero-breadcrumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <ChevronRight size={12} className="bc-sep" />
                  <span className="bc-current">Moving Locations</span>
                </nav>

                <h1 className="magic-location-hero-h1">
                  Moving your home across Kenya
                </h1>

                <p className="magic-location-hero-desc">
                  From premier Nairobi neighborhoods and Kiambu gated villas to Thika Superhighway estates and nationwide inter-county highway relocations across all 47 counties, Magic Movers delivers certified white-glove moving services with zero stress.
                </p>

                <div className="magic-location-cta-row">
                  <Link href="/quote" className="location-primary-cta-btn">
                    <span>Get Free Quote</span>
                    <ArrowUpRight size={17} />
                  </Link>
                  <a href="tel:0728159980" className="location-phone-cta-btn">
                    <Phone size={15} />
                    <span>Call 0728 159 980</span>
                  </a>
                </div>
              </div>

              {/* Right Col: Quick Badge */}
              <div className="magic-location-hero-action-col">
                <div className="location-quick-badge">
                  <span className="location-quick-badge-val">47</span>
                  <span className="location-quick-badge-lbl">Counties Covered</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 4 Stats Chips Below Hero Card */}
      <section className="location-metrics-bar-section">
        <div className="section-container">
          <div className="location-metrics-grid">
            <div className="location-metric-chip">
              <span className="metric-chip-val">47</span>
              <span className="metric-chip-label">Counties Across Kenya</span>
            </div>
            <div className="location-metric-chip">
              <span className="metric-chip-val">120+</span>
              <span className="metric-chip-label">Gated Estates Covered</span>
            </div>
            <div className="location-metric-chip">
              <span className="metric-chip-val">25,000+</span>
              <span className="metric-chip-label">Relocations Delivered</span>
            </div>
            <div className="location-metric-chip">
              <span className="metric-chip-val">24/7</span>
              <span className="metric-chip-label">Satellite GPS Dispatch</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Locations Directory Grid ── */}
      <section className="directory-section">
        <div className="content-container">
          <div className="directory-header">
            <span className="dir-kicker">Regional Coverage</span>
            <h2 className="dir-title">Select Your Moving Location</h2>
            <p className="dir-subtitle">
              Explore localized rates, neighborhood coverage, customer testimonials, and tailored moving guides for each area.
            </p>
          </div>

          <div className="directory-cards-grid">
            {locationsDirectory.map((loc, idx) => (
              <div key={idx} className="location-card">
                <div className="card-image-box">
                  <img src={loc.image} alt={loc.name} className="card-img" />
                  <span className="card-badge">{loc.badge}</span>
                </div>

                <div className="card-body">
                  <span className="card-stats">{loc.heroStats}</span>
                  <h3 className="card-location-name">{loc.name}</h3>
                  <p className="card-description">{loc.description}</p>

                  <div className="card-estates-chips">
                    {loc.estates.map((est, eIdx) => (
                      <span key={eIdx} className="estate-chip">
                        {est}
                      </span>
                    ))}
                  </div>

                  <Link href={loc.slug} className="card-action-btn">
                    <span>View {loc.name} Guide &amp; Rates</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Kenya Transit Corridors Callout ── */}
      <section className="corridor-section">
        <div className="content-container">
          <div className="corridor-card">
            <div className="corridor-text">
              <span className="corridor-kicker">Nationwide Coverage</span>
              <h3 className="corridor-title">Moving Inter-County Outside Nairobi?</h3>
              <p className="corridor-desc">
                We operate scheduled weekly logistics convoys along the Mombasa Highway (A109), Rift Valley &amp; Western Highway (A104), and Mt. Kenya corridors. Every truck is GPS-tracked with full Goods-in-Transit insurance.
              </p>
              <div className="corridor-features">
                <div className="feat-item">
                  <CheckCircle2 size={16} color="#0180D4" />
                  <span>Real-Time Highway GPS Tracking</span>
                </div>
                <div className="feat-item">
                  <CheckCircle2 size={16} color="#0180D4" />
                  <span>100% Replacement GIT Insurance</span>
                </div>
                <div className="feat-item">
                  <CheckCircle2 size={16} color="#0180D4" />
                  <span>Door-to-Door Unpacking &amp; Setup</span>
                </div>
              </div>
            </div>

            <div className="corridor-cta">
              <Link href="/movers-in-kenya" className="btn-corridor-view">
                <span>View Inter-County Moving</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STYLES ── */}
      <style jsx global>{`
        .locations-index-root,
        .locations-index-root button,
        .locations-index-root input,
        .locations-index-root h1,
        .locations-index-root h2,
        .locations-index-root h3,
        .locations-index-root h4,
        .locations-index-root p,
        .locations-index-root span {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;
        }
      `}</style>

      <style jsx>{`
        .locations-index-root {
          background-color: #EAF3FC;
          color: #0D1117;
          min-height: 100vh;
        }

        .content-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        /* ── 1. MAGIC MOVING CINEMATIC LOCATION HERO STAGE ── */
        .magic-location-hero-stage {
          width: 100%;
          padding: 12px 16px 8px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          background: #EAF3FC;
        }

        .magic-location-hero-card {
          position: relative;
          width: 100%;
          max-width: 1400px;
          height: 520px;
          min-height: 480px;
          border-radius: 28px;
          overflow: hidden;
          background: #000000;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.12);
        }

        .magic-location-hero-bg {
          position: absolute;
          inset: 0;
          border-radius: 28px;
          overflow: hidden;
        }

        .magic-location-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .magic-location-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.12) 0%,
            rgba(0, 0, 0, 0.42) 45%,
            rgba(0, 0, 0, 0.88) 100%
          );
        }

        .magic-location-hero-container {
          position: relative;
          z-index: 2;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 0 44px 44px;
          box-sizing: border-box;
        }

        .magic-location-hero-bottom-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 36px;
        }

        .magic-location-hero-text-col {
          max-width: 780px;
        }

        .magic-hero-breadcrumbs {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: rgba(255, 255, 255, 0.65);
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 400;
          margin-bottom: 14px;
        }

        .magic-hero-breadcrumbs a {
          color: rgba(255, 255, 255, 0.65);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .magic-hero-breadcrumbs a:hover {
          color: #FFFFFF;
        }

        .bc-sep {
          color: rgba(255, 255, 255, 0.35);
        }

        .bc-current {
          color: #38BDF8;
          font-weight: 500;
        }

        .magic-location-hero-h1 {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(3.2rem, 5.2vw, 4.8rem);
          font-weight: 400;
          color: #FFFFFF;
          line-height: 1.05;
          letter-spacing: -0.02em;
          margin: 0 0 16px 0;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.4);
        }

        .magic-location-hero-desc {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(14.5px, 1.2vw, 16px);
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.88);
          margin: 0 0 24px 0;
          max-width: 680px;
          text-shadow: 0 1px 8px rgba(0, 0, 0, 0.4);
        }

        .magic-location-cta-row {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .location-primary-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0180D4;
          color: #FFFFFF;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 14.5px;
          font-weight: 600;
          padding: 12px 24px;
          border-radius: 9999px;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.35);
          transition: all 0.2s ease;
        }

        .location-primary-cta-btn:hover {
          background: #026bb3;
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(1, 128, 212, 0.45);
        }

        .location-phone-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.28);
          color: #FFFFFF;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 14.5px;
          font-weight: 600;
          padding: 12px 22px;
          border-radius: 9999px;
          text-decoration: none;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          transition: all 0.2s ease;
        }

        .location-phone-cta-btn:hover {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.45);
          transform: translateY(-1px);
        }

        .magic-location-hero-action-col {
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 16px;
          padding-bottom: 4px;
        }

        .location-quick-badge {
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 14px;
          padding: 10px 18px;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .location-quick-badge-val {
          color: #38BDF8;
          font-size: 18px;
          font-weight: 700;
        }

        .location-quick-badge-lbl {
          color: rgba(255, 255, 255, 0.78);
          font-size: 12px;
        }

        /* ── Location Metrics Bar ── */
        .location-metrics-bar-section {
          width: 100%;
          padding: 24px 0 28px;
          background: #EAF3FC;
        }

        .location-metrics-grid {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          box-sizing: border-box;
        }

        .location-metric-chip {
          background: #FFFFFF;
          border: none;
          border-radius: 18px;
          padding: 24px 22px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .location-metric-chip:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.08);
        }

        .metric-chip-val {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 34px;
          color: #0180D4;
          line-height: 1;
        }

        .metric-chip-label {
          font-size: 13.5px;
          color: #4B5563;
          font-weight: 500;
        }

        /* ── Directory Section ── */
        .directory-section {
          padding: 60px 0 90px;
          background: #EAF3FC;
        }

        .directory-header {
          text-align: center;
          margin-bottom: 52px;
        }

        .dir-kicker {
          display: inline-block;
          padding: 6px 16px;
          border-radius: 9999px;
          background: #DCEEFB;
          color: #0180D4;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .dir-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(32px, 3.8vw, 44px);
          font-weight: 400;
          color: #0A1931;
          margin: 0 0 14px;
          letter-spacing: -0.015em;
        }

        .dir-subtitle {
          font-size: 15.5px;
          color: #64748B;
          max-width: 620px;
          margin: 0 auto;
          line-height: 1.55;
        }

        .directory-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }

        .location-card {
          background: #FFFFFF;
          border-radius: 20px;
          border: none;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .location-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.08);
        }

        .card-image-box {
          position: relative;
          width: 100%;
          height: 230px;
          overflow: hidden;
          background: #0B0F17;
        }

        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .location-card:hover .card-img {
          transform: scale(1.04);
        }

        .card-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(1, 128, 212, 0.92);
          backdrop-filter: blur(8px);
          color: #FFFFFF;
          font-size: 11.5px;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 9999px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .card-body {
          padding: 28px 24px 24px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .card-stats {
          font-size: 12.5px;
          font-weight: 600;
          color: #0180D4;
          margin-bottom: 8px;
          display: block;
        }

        .card-location-name {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 26px;
          font-weight: 400;
          color: #0A1931;
          margin: 0 0 10px;
          letter-spacing: -0.015em;
        }

        .card-description {
          font-size: 14px;
          line-height: 1.55;
          color: #475569;
          margin: 0 0 18px;
        }

        .card-estates-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 22px;
          flex: 1;
        }

        .estate-chip {
          background: #EAF3FC;
          color: #0180D4;
          font-size: 12px;
          padding: 5px 12px;
          border-radius: 9999px;
          font-weight: 600;
        }

        .card-action-btn {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 20px;
          background: #EAF3FC;
          border: none;
          border-radius: 9999px;
          color: #0180D4;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .card-action-btn:hover {
          background: #0180D4;
          color: #FFFFFF;
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.25);
        }

        /* ── Corridor Section ── */
        .corridor-section {
          padding: 0 0 96px;
          background: #EAF3FC;
        }

        .corridor-card {
          background: linear-gradient(135deg, #072042 0%, #0A1931 100%);
          border-radius: 24px;
          border: none;
          box-shadow: 0 12px 36px rgba(4, 22, 48, 0.16);
          padding: 48px;
          display: grid;
          grid-template-columns: 1.4fr 0.6fr;
          gap: 40px;
          align-items: center;
          box-sizing: border-box;
          color: #FFFFFF;
        }

        .corridor-kicker {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #38BDF8;
          display: block;
          margin-bottom: 8px;
        }

        .corridor-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(28px, 3vw, 36px);
          font-weight: 400;
          margin: 0 0 12px;
          letter-spacing: -0.015em;
        }

        .corridor-desc {
          font-size: 15px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.75);
          margin: 0 0 24px;
        }

        .corridor-features {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .feat-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.9);
          font-weight: 500;
        }

        .corridor-cta {
          display: flex;
          justify-content: flex-end;
        }

        .btn-corridor-view {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0180D4;
          color: #FFFFFF;
          padding: 16px 28px;
          border-radius: 9999px;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.15s ease;
        }

        .btn-corridor-view:hover {
          background: #026bb3;
          transform: translateY(-2px);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 991px) {
          .hero-editorial-row {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .directory-cards-grid {
            grid-template-columns: 1fr;
          }

          .corridor-card {
            grid-template-columns: 1fr;
            padding: 32px;
          }

          .corridor-cta {
            justify-content: flex-start;
          }
        }

        @media (max-width: 640px) {
          .location-showcase-hero {
            padding: 96px 0 40px;
          }

          .hero-trust-metrics-strip {
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
          }
        }
      `}</style>
    </div>
  )
}
