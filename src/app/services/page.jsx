'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import {
  Home,
  Building2,
  Truck,
  Globe,
  Box,
  ShieldCheck,
  ArrowUpRight,
  ChevronDown,
  Phone,
  Sparkles,
  CheckCircle2,
} from 'lucide-react'
import PreFooterSection from '../../components/home/PreFooterSection'

const coreServices = [
  {
    slug: 'residential-moving',
    title: 'Residential House Moving',
    category: 'Home Relocation',
    desc: 'The gold standard for house moving in Nairobi and across Kenya. Multi-layer quilted blankets, precision furniture disassembly, and room-by-room setup.',
    image: '/images/overview-residential-move.webp',
    highlights: ['White-glove furniture protection', 'Bed & wardrobe joinery assembly', 'Color-coded room inventory'],
  },
  {
    slug: 'office-relocation',
    title: 'Office & Corporate Relocation',
    category: 'Corporate Division',
    desc: 'Zero-downtime corporate office transitions executed outside working hours and weekends. IT server crating, modular workstations, and archive security.',
    image: '/images/service-office-relocation.webp',
    highlights: ['Server rack & IT disconnect/reconnect', 'Weekend & overnight execution', 'Numbered security seals on archives'],
  },
  {
    slug: 'long-distance-movers',
    title: 'Inter-County Long-Distance Moving',
    category: 'Nationwide Transit',
    desc: 'Direct highway relocations connecting Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, and all 47 counties with dedicated closed container lorries.',
    image: '/images/hero-convoy-sunset-hd.webp',
    highlights: ['Dedicated single-carrier trucks', 'Real-time GPS satellite tracking', 'Guaranteed scheduled arrival times'],
  },
  {
    slug: 'international-moving',
    title: 'Cross-Border & International Relocation',
    category: 'Global Relocation',
    desc: 'Seamless worldwide relocations across East Africa and worldwide via air and ocean freight. Complete KRA customs clearance and ToR duty exemption handling.',
    image: '/images/service-crossborder-convoy.webp',
    highlights: ['KRA customs clearance management', 'Export ISPM-15 wooden crating', 'Full container load (FCL/LCL)'],
  },
  {
    slug: 'commercial-movers',
    title: 'Commercial Haulage & Retail Logistics',
    category: 'Commercial Logistics',
    desc: 'Heavy-duty commercial freight, retail store fitouts, hospitality transitions, and scheduled fleet transport with hydraulic tail-lift lorries.',
    image: '/images/service-commercial-move.webp',
    highlights: ['2-Ton hydraulic tail-lift lorries', 'Retail merchandise & fixture moves', 'Scheduled commercial contracts'],
  },
  {
    slug: 'storage-and-warehousing',
    title: 'Secure Storage & Warehousing',
    category: 'Secure Storage',
    desc: '24/7 guarded, climate-monitored, pest-managed storage facilities in Nairobi. Flexible month-to-month terms for household goods and business inventory.',
    image: '/images/overview-crates-truck.webp',
    highlights: ['24/7 CCTV & manned security', 'Pest-managed & climate-monitored', 'Flexible month-to-month rental'],
  },
]

const servicesFaqs = [
  {
    q: 'How do I book a move with Magic Movers?',
    a: 'You can request an instant quote online through our website quote calculator or call our dispatch team directly on 0728 159 980. We provide either a virtual video survey or an in-person physical survey to deliver a fixed, transparent quote.',
  },
  {
    q: 'Are your moving trucks closed and weather-tight?',
    a: 'Yes, 100% of our fleet consists of closed, weather-tight steel container lorries equipped with internal tie-down tracking and hydraulic tail lifts, protecting your possessions against dust, rain, and road shock.',
  },
  {
    q: 'Do you supply boxes and packing materials?',
    a: 'Yes, our team brings all specialized packing supplies on move day, including double-wall heavy cartons, wardrobe boxes with hanging rails, cellular bubble wrap, adhesive tape, and thick royal blue moving blankets.',
  },
  {
    q: 'Is my cargo insured during transit?',
    a: 'Yes, all residential, corporate, and long-distance moves handled by Magic Movers are protected under comprehensive Goods-in-Transit insurance.',
  },
  {
    q: 'Can you move heavy items like fireproof safes and pianos?',
    a: 'Absolutely. Our crew chiefs and lifting specialists are certified through the Magic Moving Academy in ergonomic kinematic lifting, piano skids, stair-climbers, and floor-protection neoprene runners.',
  },
]

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="services-overview-page">
      {/* ── 1. HERO BANNER ── */}
      <section className="services-hero-section">
        <div className="services-hero-container">
          <div className="hero-eyebrow-pill">
            <Sparkles size={14} color="#0180D4" />
            <span>MAGIC MOVERS FLEET & SERVICES</span>
          </div>

          <h1 className="services-hero-title">
            Moving Services in Nairobi &amp; Relocation Across Kenya
          </h1>

          <p className="services-hero-lead">
            Ranked among premier moving companies in Kenya, Magic Movers provides certified moving services in Nairobi and all 47 counties. From stress-free residential house moves to zero-downtime office transitions and secure storage, our moving services in Nairobi deliver complete peace of mind.
          </p>

          <div className="services-hero-actions">
            <Link href="/quote" className="btn-primary-blue">
              <span>Get an Instant Quote</span>
              <ArrowUpRight size={17} />
            </Link>
            <a href="tel:0728159980" className="btn-secondary-phone">
              <Phone size={15} />
              <span>Call 0728 159 980</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── 2. METRICS STRIP ── */}
      <section className="services-metrics-strip">
        <div className="metrics-inner">
          <div className="metric-box">
            <span className="metric-num">25,000+</span>
            <span className="metric-label">Successful Relocations</span>
          </div>
          <div className="metric-box">
            <span className="metric-num">99.8%</span>
            <span className="metric-label">Zero-Damage Track Record</span>
          </div>
          <div className="metric-box">
            <span className="metric-num">47</span>
            <span className="metric-label">Counties Across Kenya</span>
          </div>
          <div className="metric-box">
            <span className="metric-num">100%</span>
            <span className="metric-label">Full-Time Academy Crew</span>
          </div>
        </div>
      </section>

      {/* ── 3. SIX CORE SERVICES GRID ── */}
      <section className="services-catalog-section">
        <div className="catalog-container">
          <div className="catalog-header">
            <span className="catalog-eyebrow">WHAT WE DO</span>
            <h2 className="catalog-title">Comprehensive Moving Services in Nairobi</h2>
            <p className="catalog-sub">Explore our full suite of moving services in Nairobi, inter-county transit, and secure warehouse facilities.</p>
          </div>

          <div className="catalog-grid">
            {coreServices.map((svc) => (
              <article key={svc.slug} className="catalog-card">
                <Link href={`/services/${svc.slug}/`} className="card-image-link">
                  <div className="card-image-wrap">
                    <img src={svc.image} alt={svc.title} className="card-img" loading="lazy" />
                    <span className="card-category-badge">{svc.category}</span>
                  </div>
                </Link>

                <div className="card-content">
                  <h3 className="card-title">
                    <Link href={`/services/${svc.slug}/`}>{svc.title}</Link>
                  </h3>
                  <p className="card-desc">{svc.desc}</p>

                  <ul className="card-highlights">
                    {svc.highlights.map((h, i) => (
                      <li key={i}>
                        <CheckCircle2 size={15} color="#0180D4" strokeWidth={2.2} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={`/services/${svc.slug}/`} className="card-cta-link">
                    <span>Explore {svc.title}</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. WHY CHOOSE MAGIC MOVERS ── */}
      <section className="services-why-section">
        <div className="why-container">
          <div className="why-header">
            <span className="why-eyebrow">THE MAGIC MOVERS DIFFERENCE</span>
            <h2 className="why-title">Why Kenya Trusts Magic Movers</h2>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon-wrap">
                <ShieldCheck size={24} color="#0180D4" />
              </div>
              <h3 className="why-card-title">Certified Academy Craftsmen</h3>
              <p className="why-card-desc">Zero casual street labor. Every moving specialist is a full-time, vetted employee trained at the Magic Moving Academy.</p>
            </div>

            <div className="why-card">
              <div className="why-icon-wrap">
                <Truck size={24} color="#0180D4" />
              </div>
              <h3 className="why-card-title">Dedicated Closed Lorries</h3>
              <p className="why-card-desc">Modern royal blue container trucks with hydraulic tail lifts and real-time GPS tracking protect your goods from origin to destination.</p>
            </div>

            <div className="why-card">
              <div className="why-icon-wrap">
                <Box size={24} color="#0180D4" />
              </div>
              <h3 className="why-card-title">Multi-Layer Protective Wrap</h3>
              <p className="why-card-desc">Padded quilted blankets, cellular bubble wrap, and custom crating protect delicate hardwood, glass, and electronics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. FAQS ── */}
      <section className="services-faqs-section">
        <div className="faqs-container">
          <div className="faqs-header">
            <span className="faqs-eyebrow">FAQ</span>
            <h2 className="faqs-title">Frequently Asked Questions</h2>
          </div>

          <div className="faqs-list">
            {servicesFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={idx} className={`faq-row ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-btn"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-q">{faq.q}</span>
                    <ChevronDown size={18} className={`faq-arrow ${isOpen ? 'rotate' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="faq-body">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 6. SIGNATURE PRE-FOOTER ── */}
      <PreFooterSection />

      <style jsx>{`
        .services-overview-page {
          width: 100%;
          background: #05070B;
          color: #FFFFFF;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          min-height: 100vh;
        }

        /* ── HERO ── */
        .services-hero-section {
          padding: 80px 24px 64px;
          text-align: center;
          background: radial-gradient(circle at 50% 20%, rgba(1, 128, 212, 0.12) 0%, rgba(5, 7, 11, 0) 70%);
        }

        .services-hero-container {
          max-width: 960px;
          margin: 0 auto;
        }

        .hero-eyebrow-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          border-radius: 9999px;
          background: rgba(1, 128, 212, 0.12);
          border: 1px solid rgba(1, 128, 212, 0.3);
          font-size: 12.5px;
          font-weight: 600;
          letter-spacing: 0.05em;
          color: #0180D4;
          margin-bottom: 24px;
        }

        .services-hero-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.8rem, 4.8vw, 4.2rem);
          font-weight: 400;
          line-height: 1.08;
          letter-spacing: -0.02em;
          color: #FFFFFF;
          margin: 0 0 20px;
        }

        .services-hero-lead {
          font-size: 17px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.72);
          max-width: 760px;
          margin: 0 auto 36px;
        }

        .services-hero-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .btn-primary-blue {
          background-color: #0180D4;
          color: #FFFFFF;
          border-radius: 9999px;
          padding: 14px 30px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(1, 128, 212, 0.4);
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .btn-primary-blue:hover {
          background-color: #0294f5;
          transform: translateY(-2px);
        }

        .btn-secondary-phone {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #FFFFFF;
          border-radius: 9999px;
          padding: 14px 26px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 14.5px;
          font-weight: 500;
          text-decoration: none;
          transition: background 0.2s ease;
        }

        .btn-secondary-phone:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        /* ── METRICS ── */
        .services-metrics-strip {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          background: #090E18;
          padding: 36px 24px;
        }

        .metrics-inner {
          max-width: 1380px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        @media (max-width: 860px) {
          .metrics-inner {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }

        .metric-box {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .metric-num {
          font-size: clamp(2rem, 2.5vw, 2.6rem);
          font-weight: 600;
          color: #0180D4;
          letter-spacing: -0.02em;
        }

        .metric-label {
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.65);
        }

        /* ── CATALOG ── */
        .services-catalog-section {
          padding: 96px 24px;
        }

        .catalog-container {
          max-width: 1380px;
          margin: 0 auto;
        }

        .catalog-header {
          max-width: 700px;
          margin-bottom: 56px;
        }

        .catalog-eyebrow {
          font-size: 13px;
          font-weight: 600;
          color: #0180D4;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          display: inline-block;
          margin-bottom: 12px;
        }

        .catalog-title {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(2.2rem, 3.2vw, 3rem);
          font-weight: 400;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          line-height: 1.1;
          color: #FFFFFF;
          margin: 0 0 12px;
        }

        .catalog-sub {
          font-size: 16px;
          color: rgba(255, 255, 255, 0.65);
          margin: 0;
        }

        .catalog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        @media (max-width: 1024px) {
          .catalog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .catalog-grid {
            grid-template-columns: 1fr;
          }
        }

        .catalog-card {
          background: #0D121F;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .catalog-card:hover {
          transform: translateY(-4px);
          border-color: rgba(1, 128, 212, 0.4);
        }

        .card-image-wrap {
          position: relative;
          width: 100%;
          height: 220px;
          overflow: hidden;
          background: #05070B;
        }

        .card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .catalog-card:hover .card-img {
          transform: scale(1.04);
        }

        .card-category-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(5, 7, 11, 0.8);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 11.5px;
          font-weight: 600;
          color: #FFFFFF;
        }

        .card-content {
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .card-title {
          font-size: 20px;
          font-weight: 500;
          margin: 0 0 10px;
        }

        .card-title a {
          color: #FFFFFF;
          text-decoration: none;
          transition: color 0.15s ease;
        }

        .card-title a:hover {
          color: #0180D4;
        }

        .card-desc {
          font-size: 14px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.65);
          margin: 0 0 20px;
          flex: 1;
        }

        .card-highlights {
          list-style: none;
          padding: 0;
          margin: 0 0 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .card-highlights li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.85);
        }

        .card-cta-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 600;
          color: #0180D4;
          text-decoration: none;
          transition: gap 0.2s ease;
        }

        .card-cta-link:hover {
          gap: 9px;
          color: #0294f5;
        }

        /* ── WHY CHOOSE ── */
        .services-why-section {
          padding: 96px 24px;
          background: #090E18;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .why-container {
          max-width: 1380px;
          margin: 0 auto;
        }

        .why-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 56px;
        }

        .why-eyebrow {
          font-size: 13px;
          font-weight: 600;
          color: #0180D4;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .why-title {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(2.2rem, 3.2vw, 3rem);
          font-weight: 400;
          color: #FFFFFF;
          margin: 12px 0 0;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          line-height: 1.1;
        }

        .why-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        @media (max-width: 860px) {
          .why-grid {
            grid-template-columns: 1fr;
          }
        }

        .why-card {
          background: #0D121F;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 36px 28px;
        }

        .why-icon-wrap {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          background: rgba(1, 128, 212, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }

        .why-card-title {
          font-size: 20px;
          font-weight: 500;
          color: #FFFFFF;
          margin: 0 0 10px;
        }

        .why-card-desc {
          font-size: 14.5px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.68);
          margin: 0;
        }

        /* ── FAQS ── */
        .services-faqs-section {
          padding: 96px 24px;
        }

        .faqs-container {
          max-width: 900px;
          margin: 0 auto;
        }

        .faqs-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .faqs-eyebrow {
          font-size: 13px;
          font-weight: 600;
          color: #0180D4;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .faqs-title {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(2.2rem, 3vw, 2.85rem);
          font-weight: 400;
          color: #FFFFFF;
          margin: 8px 0 0;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          line-height: 1.1;
        }

        .faqs-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .faq-row {
          background: #0D121F;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          overflow: hidden;
        }

        .faq-row.open {
          border-color: rgba(1, 128, 212, 0.4);
        }

        .faq-btn {
          width: 100%;
          padding: 20px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: none;
          border: none;
          color: #FFFFFF;
          cursor: pointer;
          text-align: left;
          font-family: inherit;
        }

        .faq-q {
          font-size: 16px;
          font-weight: 500;
        }

        .faq-arrow {
          color: rgba(255, 255, 255, 0.6);
          transition: transform 0.2s ease;
          flex-shrink: 0;
          margin-left: 16px;
        }

        .faq-arrow.rotate {
          transform: rotate(180deg);
          color: #0180D4;
        }

        .faq-body {
          padding: 0 24px 20px;
        }

        .faq-body p {
          font-size: 14.5px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
        }
      `}</style>
    </div>
  )
}
