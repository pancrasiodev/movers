'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import {
  MapPin,
  Phone,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react'
import PreFooterSection from '../home/PreFooterSection'

const locationServices = [
  {
    title: 'RESIDENTIAL HOUSE & APARTMENT MOVING',
    desc: 'From high-rise apartments and penthouses to standalone gated villas, our academy-certified craftsmen wrap every item in triple-layer quilted blankets with dedicated room-by-room labeling and zero scratches.',
    image: '/images/crew-sofa-carry.webp',
    imageAlt: 'Two Magic Movers crew members safely lifting and positioning a sofa',
    href: '/services/residential-moving',
  },
  {
    title: 'OFFICE & BUSINESS RELOCATION',
    desc: 'Systematic corporate relocations with hardware magnetic tracking, calibrated workstation disassembly, labeled indexing, and flawless reassembly with zero business disruption.',
    image: '/images/crew-carpentry-tools.webp',
    imageAlt: 'Joinery and architectural furniture disassembly workshop',
    href: '/services/office-relocation',
  },
  {
    title: 'LONG-DISTANCE & INTER-COUNTY MOVING',
    desc: 'Scheduled highway transit connecting Nairobi, Mombasa, Kisumu, Nakuru, and all 47 counties with real-time GPS tracking and 100% underwritten Goods-in-Transit insurance.',
    image: '/images/crew-truck-loading.webp',
    imageAlt: 'Closed body truck loading for inter-county moving',
    href: '/services/long-distance-movers',
  },
  {
    title: 'SECURE STORAGE & CUSTOM CRATING',
    desc: 'Climate-controlled warehouse storage with 24/7 CCTV surveillance, biometric access control, and specialized wooden crating for African canvas artwork, glass dining tables, and delicate electronics.',
    image: '/images/crew-delicate-wrap.webp',
    imageAlt: 'Specialized fine art and delicate crating workshop',
    href: '/services/storage-and-warehousing',
  },
]

export default function LocationPageView({ location }) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0)
  const [activeFaq, setActiveFaq] = useState(0)

  if (!location) {
    return (
      <div style={{ padding: '120px 24px', textAlign: 'center', background: '#EAF3FC', color: '#0A1931' }}>
        <h2>Location Not Found</h2>
        <Link href="/locations" style={{ color: '#0180D4' }}>View All Locations</Link>
      </div>
    )
  }

  const quoteUrl = `/quote/?pickup=${encodeURIComponent(location.quotePreFill?.origin || location.regionName)}&dest=${encodeURIComponent(location.quotePreFill?.dest || 'New Home')}`

  // 4 Stat Cards matching media_1794687092660_c2ac58d6.png
  const statCardsData = [
    {
      num: location.stats?.[0]?.val || '25,000+',
      title: location.stats?.[0]?.label || 'Completed Moves',
      desc: `Carefully relocated households and executive corporate headquarters across ${location.regionName} since 2011.`,
    },
    {
      num: location.stats?.[1]?.val || '47',
      title: location.stats?.[1]?.label || 'Counties Covered',
      desc: 'Nationwide highway operations connecting Nairobi, Mombasa, Kisumu, Nakuru, and beyond.',
    },
    {
      num: location.stats?.[2]?.val || '100%',
      title: location.stats?.[2]?.label || 'Company-Owned Fleet',
      desc: 'Clean, carpeted, closed-body trucks with GPS tracking and hydraulic lift-gates.',
    },
    {
      num: location.stats?.[3]?.val || '99.8%',
      title: location.stats?.[3]?.label || 'Zero-Damage Record',
      desc: 'Backed by comprehensive Goods-in-Transit insurance on every single trip.',
    },
  ]

  // Fallback FAQs if not in data
  const faqsData = location.faqs || [
    {
      q: `How far in advance should I book movers in ${location.regionName}?`,
      a: `We recommend booking 2 to 4 days ahead for residential moves in ${location.regionName}. However, our rapid response fleet also supports priority same-day relocations.`,
    },
    {
      q: `Do you help with estate management gate clearances in ${location.regionName}?`,
      a: 'Yes. We provide our truck registration numbers, driver details, and crew national IDs to estate security or facility management in advance for seamless entry.',
    },
    {
      q: 'Are packing boxes and furniture blankets included?',
      a: 'Yes, 100%. All moving boxes, wardrobe cartons, bubble wrap, stretch film, heavy-duty quilted blankets, and tension straps are included in your quote.',
    },
    {
      q: 'Do you disassemble and reassemble furniture at the new house?',
      a: 'Absolutely. Our craftsmen carry power tools and hardware magnetic tracking to safely dismantle and reassemble beds, modular wardrobes, and TV wall mounts.',
    },
  ]

  return (
    <div className="location-page-root">
      {/* ── 1. MAGIC MOVING CINEMATIC LOCATION HERO STAGE (Matching our new hero design) ── */}
      <div className="magic-location-hero-stage">
        <section className="magic-location-hero-card">
          <div className="magic-location-hero-bg">
            <img
              src={location.heroImage || '/images/hero-scenic-magic-lorry.webp'}
              alt={`Magic Movers Relocation in ${location.regionName}`}
              className="magic-location-hero-img"
              onError={(e) => {
                e.currentTarget.src = '/images/hero-scenic-magic-lorry.webp'
              }}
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
                  <Link href="/locations">Locations</Link>
                  <ChevronRight size={12} className="bc-sep" />
                  <span className="bc-current">{location.regionName}</span>
                </nav>

                <h1 className="magic-location-hero-h1">
                  {location.headline || `Professional Movers in ${location.regionName}`}
                </h1>

                <p className="magic-location-hero-desc">
                  {location.tagline ||
                    `Professional white-glove relocation solutions designed for speed, safety, and complete peace of mind across ${location.regionName}. We handle every detail with certified expertise.`}
                </p>

                <div className="magic-location-cta-row">
                  <Link href={quoteUrl} className="location-primary-cta-btn">
                    <span>Get Free Quote</span>
                    <ArrowUpRight size={17} />
                  </Link>
                  <a href="tel:0728159980" className="location-phone-cta-btn">
                    <Phone size={15} />
                    <span>Call 0728 159 980</span>
                  </a>
                </div>
              </div>

              {/* Right Col: Back to Locations directory link */}
              <div className="magic-location-hero-action-col">
                <Link href="/locations" className="magic-location-back-link">
                  <span>← All Locations Directory</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── 2. KEY STATS CARDS (EXACT MATCH TO media_1794687092660_c2ac58d6.png) ── */}
      <section className="location-stats-section">
        <div className="location-stats-container">
          <div className="stats-cards-grid">
            {statCardsData.map((st, idx) => (
              <div key={idx} className="stat-elevated-card">
                <span className="stat-card-number">{st.num}</span>
                <h3 className="stat-card-title">{st.title}</h3>
                <p className="stat-card-desc">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. SERVICES SECTION (EXACT MATCH TO media_1794687379937_cefb051e.png) ── */}
      <section className="location-services-section" id="services">
        <div className="location-services-container">
          {/* Header Row: Services on Left, Description on Right */}
          <div className="services-header-row">
            <h2 className="services-main-title">
              Relocation Services in {location.regionName}
            </h2>
            <p className="services-header-desc">
              Our solutions are tailored to meet the unique challenges of relocations across {location.regionName}, providing speed, reliability, and care at every stage of the journey.
            </p>
          </div>

          {/* Divided Horizontal List Rows with Thumbnail on Active */}
          <div className="services-rows-wrapper">
            {locationServices.map((srv, idx) => {
              const isActive = activeServiceIdx === idx
              return (
                <div
                  key={idx}
                  className={`services-row-item ${isActive ? 'row-active' : ''}`}
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  onClick={() => setActiveServiceIdx(idx)}
                >
                  <div className="row-main-bar">
                    {/* Left: Bold All-Caps Title */}
                    <div className="row-title-col">
                      <h3 className="row-title-text">{srv.title}</h3>
                    </div>

                    {/* Center: Image Thumbnail (visible on active row) */}
                    <div className={`row-thumb-col ${isActive ? 'thumb-visible' : ''}`}>
                      <img
                        src={srv.image}
                        alt={srv.imageAlt}
                        className="row-thumb-img"
                        loading="lazy"
                      />
                    </div>

                    {/* Right: Learn more button */}
                    <div className="row-action-col">
                      <Link href={srv.href} className="row-learn-more-btn">
                        <span>Learn more</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>

                  {/* Expanded description on active */}
                  {isActive && (
                    <div className="row-drawer-content">
                      <p className="drawer-text">{srv.desc}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 4. AREAS & ESTATES WE SERVE (ELEVATED BORDERLESS WHITE CARDS ON #EAF3FC) ── */}
      {location.estatesCovered && location.estatesCovered.length > 0 && (
        <section className="location-estates-section" id="estates">
          <div className="location-estates-container">
            <div className="estates-header-wrap">
              <span className="location-pill-badge">AREAS WE SERVE</span>
              <h2 className="estates-serif-title">
                Areas &amp; Estates Covered Across {location.regionName}
              </h2>
              <p className="estates-serif-sub">
                We operate daily moving routes across all key estates, gated communities, and commercial business districts.
              </p>
            </div>

            <div className="estates-cards-grid">
              {location.estatesCovered.map((est, idx) => (
                <div key={idx} className="estate-elevated-card">
                  <div className="estate-card-top">
                    <div className="estate-pin-icon-wrap" aria-hidden="true">
                      <MapPin size={16} color="#0180D4" />
                    </div>
                    <h3 className="estate-card-name">{est.name}</h3>
                  </div>
                  <p className="estate-card-desc">{est.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 5. FAQS (EXACT ACADEMY & HOMEPAGE DESIGN ON #EAF3FC) ── */}
      <section className="location-faqs-section" id="faqs">
        <div className="location-faqs-container">
          <div className="faqs-header">
            <span className="faqs-pill-badge">FAQs</span>
            <h2 className="faqs-main-title">
              Questions About Moving in {location.regionName}?<br />
              Glad you asked
            </h2>
          </div>

          <div className="faqs-list-wrapper">
            {faqsData.map((faq, idx) => {
              const isActive = activeFaq === idx
              return (
                <div
                  key={idx}
                  className={`faq-row-item ${isActive ? 'row-active' : ''}`}
                  onMouseEnter={() => setActiveFaq(idx)}
                >
                  <div className="faq-question-col">
                    <span className={`faq-num-badge ${isActive ? 'badge-blue' : 'badge-grey'}`}>
                      {idx + 1}
                    </span>
                    <h3 className="faq-question-text">{faq.q}</h3>
                  </div>

                  <div className="faq-answer-col">
                    <p className="faq-answer-text">{faq.a}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 6. EXPLORE OTHER MOVING HUBS ── */}
      <section className="explore-hubs-section">
        <div className="explore-hubs-container">
          <span className="explore-hubs-title">Explore Other Moving Hubs:</span>
          <div className="explore-hubs-pills">
            <Link href="/movers-in-nairobi" className={`hub-pill ${location.slug === 'movers-in-nairobi' ? 'active' : ''}`}>
              Movers in Nairobi
            </Link>
            <Link href="/movers-in-kiambu" className={`hub-pill ${location.slug === 'movers-in-kiambu' ? 'active' : ''}`}>
              Movers in Kiambu
            </Link>
            <Link href="/movers-in-thika" className={`hub-pill ${location.slug === 'movers-in-thika' ? 'active' : ''}`}>
              Movers in Thika
            </Link>
            <Link href="/movers-in-kenya" className={`hub-pill ${location.slug === 'movers-in-kenya' ? 'active' : ''}`}>
              Nationwide Movers Kenya
            </Link>
            <Link href="/locations" className="hub-pill highlight">
              All Locations Directory →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. SIGNATURE PRE-FOOTER (START A CONVERSATION BENTO CARD) ── */}
      <PreFooterSection />

      {/* ── SCOPED STYLES (100% UNIFIED MAGIC MOVING PALETTE) ── */}
      <style jsx>{`
        .location-page-root {
          background-color: #EAF3FC;
          color: #0A1931;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* ── 1. HERO STAGE ── */
        .magic-location-hero-stage {
          width: 100%;
          padding: 12px 16px 20px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          background: #EAF3FC;
        }

        .magic-location-hero-card {
          position: relative;
          width: 100%;
          max-width: 1400px;
          height: 540px;
          min-height: 500px;
          border-radius: 28px;
          overflow: hidden;
          background: #000000;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.12);
        }

        .magic-location-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border-radius: 28px;
          overflow: hidden;
          z-index: 1;
        }

        .magic-location-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 30%;
          display: block;
        }

        .magic-location-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.1) 0%,
            rgba(0, 0, 0, 0.42) 45%,
            rgba(0, 0, 0, 0.88) 100%
          );
        }

        .magic-location-hero-container {
          position: relative;
          z-index: 2;
          width: 100%;
          padding: 0 48px 48px;
          box-sizing: border-box;
        }

        .magic-location-hero-bottom-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
        }

        .magic-location-hero-text-col {
          max-width: 680px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .magic-hero-breadcrumbs {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.75);
        }

        .magic-hero-breadcrumbs a {
          color: rgba(255, 255, 255, 0.75);
          text-decoration: none;
          transition: color 0.18s ease;
        }

        .magic-hero-breadcrumbs a:hover {
          color: #FFFFFF;
        }

        .bc-current {
          color: #38BDF8;
          font-weight: 600;
        }

        .magic-location-hero-h1 {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(3.2rem, 5.2vw, 4.8rem);
          font-weight: 400;
          color: #FFFFFF;
          line-height: 1.05;
          letter-spacing: -0.015em;
          margin: 0;
        }

        .magic-location-hero-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 15.5px;
          font-weight: 400;
          line-height: 24px;
          color: rgba(255, 255, 255, 0.94);
          margin: 0;
          max-width: 580px;
          letter-spacing: 0;
        }

        .magic-location-cta-row {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 4px;
        }

        .location-primary-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0180D4;
          color: #FFFFFF;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          padding: 13px 26px;
          border-radius: 9999px;
          text-decoration: none;
          box-shadow: 0 4px 16px rgba(1, 128, 212, 0.4);
          transition: all 0.2s ease;
        }

        .location-primary-cta-btn:hover {
          background: #026bb3;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(1, 128, 212, 0.5);
        }

        .location-phone-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.3);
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
          align-items: flex-end;
          padding-bottom: 4px;
        }

        :global(.magic-location-back-link),
        .magic-location-back-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: rgba(255, 255, 255, 0.88) !important;
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
          font-weight: 500;
          text-decoration: none !important;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        :global(.magic-location-back-link:hover),
        .magic-location-back-link:hover {
          color: #FFFFFF !important;
          transform: translateX(-4px);
        }

        /* ── 2. KEY STATS CARDS (Exact match to media_1794687092660_c2ac58d6.png) ── */
        .location-stats-section {
          width: 100%;
          background: #EAF3FC;
          padding: 20px 24px 48px;
          box-sizing: border-box;
        }

        .location-stats-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .stats-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .stat-elevated-card {
          background: #FFFFFF;
          border: none;
          border-radius: 20px;
          padding: 34px 28px 30px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .stat-elevated-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.06);
        }

        .stat-card-number {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(38px, 3.8vw, 48px);
          font-weight: 400;
          line-height: 1;
          color: #0180D4;
          margin-bottom: 12px;
          display: block;
          letter-spacing: -0.015em;
        }

        .stat-card-title {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #0A1931;
          margin: 0 0 8px;
          line-height: 1.3;
        }

        .stat-card-desc {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 400;
          line-height: 1.55;
          color: #4B5563;
          margin: 0;
        }

        /* ── 3. SERVICES SECTION (Exact match to media_1794687379937_cefb051e.png) ── */
        .location-services-section {
          width: 100%;
          background: #EAF3FC;
          padding: 40px 24px 64px;
          box-sizing: border-box;
        }

        .location-services-container {
          max-width: 1320px;
          margin: 0 auto;
        }

        .services-header-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 40px;
          margin-bottom: 44px;
        }

        .services-main-title {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(40px, 4.6vw, 60px);
          font-weight: 900;
          letter-spacing: -0.025em;
          color: #0A1931;
          margin: 0;
          line-height: 1;
        }

        .services-header-desc {
          max-width: 480px;
          font-size: 14.5px;
          line-height: 1.55;
          color: #4B5563;
          margin: 0;
          font-weight: 400;
        }

        .services-rows-wrapper {
          border-top: 1px solid rgba(10, 25, 49, 0.14);
          display: flex;
          flex-direction: column;
        }

        .services-row-item {
          border-bottom: 1px solid rgba(10, 25, 49, 0.14);
          padding: 26px 0;
          cursor: pointer;
          transition: background-color 0.2s ease, padding 0.2s ease;
        }

        .services-row-item:hover,
        .services-row-item.row-active {
          padding-left: 12px;
          padding-right: 12px;
          background: rgba(255, 255, 255, 0.35);
          border-radius: 14px;
        }

        .row-main-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .row-title-col {
          flex: 1;
        }

        .row-title-text {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(17px, 1.8vw, 24px);
          font-weight: 800;
          letter-spacing: -0.015em;
          color: #0A1931;
          margin: 0;
          text-transform: uppercase;
        }

        .row-thumb-col {
          width: 0;
          opacity: 0;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          flex-shrink: 0;
        }

        .row-thumb-col.thumb-visible {
          width: 140px;
          opacity: 1;
        }

        .row-thumb-img {
          width: 130px;
          height: 64px;
          object-fit: cover;
          border-radius: 10px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
          display: block;
        }

        .row-action-col {
          flex-shrink: 0;
        }

        :global(.row-learn-more-btn),
        .row-learn-more-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FFFFFF;
          color: #0A1931 !important;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          padding: 10px 20px;
          border-radius: 9999px;
          text-decoration: none !important;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          transition: all 0.2s ease;
        }

        :global(.row-learn-more-btn:hover),
        .row-learn-more-btn:hover {
          background: #0180D4;
          color: #FFFFFF !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.3);
        }

        .row-drawer-content {
          padding-top: 14px;
          max-width: 820px;
        }

        .drawer-text {
          font-size: 14.5px;
          line-height: 1.6;
          color: #4B5563;
          margin: 0;
        }

        /* ── 4. AREAS & ESTATES WE SERVE ── */
        .location-estates-section {
          width: 100%;
          background: #EAF3FC;
          padding: 60px 24px 84px;
          box-sizing: border-box;
        }

        .location-estates-container {
          max-width: 1320px;
          margin: 0 auto;
        }

        .estates-header-wrap {
          text-align: center;
          margin-bottom: 48px;
          max-width: 820px;
          margin-left: auto;
          margin-right: auto;
        }

        .location-pill-badge {
          display: inline-block;
          padding: 6px 16px;
          border-radius: 9999px;
          background: #DCEEFB;
          color: #0180D4;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .estates-serif-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.4rem, 4vw, 3.4rem);
          font-weight: 400;
          color: #0A1931;
          line-height: 1.15;
          letter-spacing: -0.015em;
          margin: 0 0 12px;
        }

        .estates-serif-sub {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 15.5px;
          font-weight: 400;
          color: #64748B;
          line-height: 1.6;
          margin: 0;
        }

        .estates-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .estate-elevated-card {
          background: #FFFFFF;
          border: none;
          border-radius: 20px;
          padding: 28px 24px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 180px;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .estate-elevated-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.06);
        }

        .estate-card-top {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 12px;
        }

        .estate-pin-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #EAF3FC;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .estate-card-name {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #0A1931;
          margin: 4px 0 0;
          line-height: 1.3;
        }

        .estate-card-desc {
          font-size: 13.5px;
          font-weight: 400;
          line-height: 1.55;
          color: #4B5563;
          margin: 0;
        }

        /* ── 5. FAQS (Matching Academy / Magic Moving style) ── */
        .location-faqs-section {
          width: 100%;
          background: #EAF3FC;
          padding: 60px 24px 88px;
          box-sizing: border-box;
        }

        .location-faqs-container {
          max-width: 1320px;
          margin: 0 auto;
        }

        .faqs-header {
          margin-bottom: 48px;
        }

        .faqs-pill-badge {
          display: inline-block;
          padding: 5px 14px;
          border-radius: 9999px;
          background: #DCEEFB;
          color: #0180D4;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .faqs-main-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(38px, 4.4vw, 56px);
          font-weight: 400;
          line-height: 1.08;
          color: #0A1931;
          margin: 0;
          letter-spacing: -0.02em;
        }

        .faqs-list-wrapper {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .faq-row-item {
          background: #FFFFFF;
          border: none;
          border-radius: 20px;
          padding: 28px 36px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
          box-sizing: border-box;
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 40px;
          align-items: center;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .faq-row-item:hover,
        .faq-row-item.row-active {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(0, 0, 0, 0.06);
        }

        .faq-question-col {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .faq-num-badge {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 700;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .faq-num-badge.badge-blue {
          background: #0180D4;
          color: #FFFFFF;
        }

        .faq-num-badge.badge-grey {
          background: #EAF3FC;
          color: #0180D4;
        }

        .faq-question-text {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #0A1931;
          margin: 0;
          line-height: 1.35;
        }

        .faq-answer-col {
          display: flex;
          align-items: center;
        }

        .faq-answer-text {
          font-size: 14px;
          line-height: 1.6;
          color: #4B5563;
          margin: 0;
        }

        /* ── 6. EXPLORE OTHER HUBS ── */
        .explore-hubs-section {
          padding: 24px 24px 64px;
          background: #EAF3FC;
          box-sizing: border-box;
        }

        .explore-hubs-container {
          max-width: 1320px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .explore-hubs-title {
          font-size: 14.5px;
          font-weight: 600;
          color: #0A1931;
          letter-spacing: -0.01em;
        }

        .explore-hubs-pills {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .hub-pill {
          background: #FFFFFF;
          border: none !important;
          color: #0A1931;
          font-size: 13.5px;
          font-weight: 600;
          padding: 10px 20px;
          border-radius: 9999px;
          text-decoration: none;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
          transition: all 0.18s ease;
        }

        .hub-pill:hover,
        .hub-pill.active {
          background: #0180D4;
          color: #FFFFFF;
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(1, 128, 212, 0.25);
        }

        .hub-pill.highlight {
          background: #0180D4;
          color: #FFFFFF;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.35);
        }

        .hub-pill.highlight:hover {
          background: #026bb3;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 1024px) {
          .magic-location-hero-stage {
            padding: 12px 16px 16px;
          }
          .magic-location-hero-card {
            height: 460px;
            min-height: 420px;
            border-radius: 24px;
          }
          .magic-location-hero-bg {
            border-radius: 24px;
          }
          .magic-location-hero-container {
            padding: 0 28px 36px;
          }
          .magic-location-hero-bottom-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }
          .stats-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .estates-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .faq-row-item {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }

        @media (max-width: 640px) {
          .magic-location-hero-stage {
            padding: 8px 8px 12px;
          }
          .magic-location-hero-card {
            height: 420px;
            min-height: 380px;
            border-radius: 20px;
          }
          .magic-location-hero-bg {
            border-radius: 20px;
          }
          .magic-location-hero-container {
            padding: 0 20px 24px;
          }
          .magic-location-hero-h1 {
            font-size: 2.5rem;
          }
          .stats-cards-grid {
            grid-template-columns: 1fr;
          }
          .estates-cards-grid {
            grid-template-columns: 1fr;
          }
          .services-header-row {
            flex-direction: column;
            gap: 16px;
          }
          .row-thumb-col.thumb-visible {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
