'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import {
  Star,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  Clock,
  ChevronRight,
  Sparkles,
  Phone,
  ArrowUpRight,
} from 'lucide-react'

const allTestimonials = [
  {
    id: 1,
    name: 'Dr. Mary Mwangi',
    role: 'Homeowner & Clinical Director',
    company: 'Karen Estate, Nairobi',
    category: 'residential',
    rating: 5,
    avatar: '/images/Mary.webp',
    impactBadge: 'Zero Scratches on Antiques',
    quote:
      'Finding dependable movers in Nairobi who understand how to handle fine art and antique mahogany furniture is rare. Magic Moving arrived right at 07:30 AM with quilted blankets, wardrobe cartons, and high-density foam padding. As true relocation professionals, their certified crew took total ownership and placed every item exactly where we wanted.',
  },
  {
    id: 2,
    name: 'Kefas Ndung\'u',
    role: 'Operations Director',
    company: 'Aviation Logistics Hub, Westlands',
    category: 'office',
    rating: 5,
    avatar: '/images/kefas.webp',
    impactBadge: 'Zero-Downtime Office Move',
    quote:
      'When relocating our 45-person headquarters across Westlands, we needed an experienced corporate moving team capable of working over a single weekend. Magic Moving systematically disassembled our modular workstations, crated our server racks, and reassembled everything by Sunday afternoon. Truly the most reliable crew in Kenya for seamless office transitions.',
  },
  {
    id: 3,
    name: 'Mwaniki Gitau',
    role: 'Apartment Resident',
    company: 'Kilimani, Nairobi',
    category: 'residential',
    rating: 5,
    avatar: '/images/mwaniki.webp',
    impactBadge: 'Fast 4th-Floor Apartment Move',
    quote:
      'Moving out of a high-rise without a freight elevator felt daunting, but Magic Moving made it effortless. Their team handled stair logistics, delicate glassware wrapping, and bed joinery reassembly flawlessly in under 5 hours. Highly recommend Magic Moving to anyone relocating apartments.',
  },
  {
    id: 4,
    name: 'Pancrasio Kariuki',
    role: 'Villa Owner',
    company: 'Runda, Nairobi',
    category: 'intercounty',
    rating: 5,
    avatar: '/images/pancrasio.webp',
    impactBadge: 'Punctual Inter-County Haulage',
    quote:
      'We moved our family household from Nairobi to Mombasa. Magic Moving provided sealed, weather-tight container trucks with real-time GPS tracking. If you are looking for trusted movers in Nairobi who deliver white-glove inter-county haulage across Kenya, Magic Moving is the gold standard.',
  },
  {
    id: 5,
    name: 'David Njuguna',
    role: 'Managing Partner',
    company: 'Financial Consultancy, Upper Hill',
    category: 'office',
    rating: 5,
    avatar: '/images/client-faith.webp',
    impactBadge: 'Secure Document Archives',
    quote:
      'Confidentiality and punctuality were non-negotiable for our law firm move. Magic Moving deployed numbered tamper-evident security bins and color-coded carts. We consider them the top choice for professional office shifting and secure archive logistics.',
  },
  {
    id: 6,
    name: 'Kariuki Muriuki',
    role: 'Commercial Client',
    company: 'Kileleshwa, Nairobi',
    category: 'storage',
    rating: 5,
    avatar: '/images/client-brian.webp',
    impactBadge: 'Guarded Climate Storage',
    quote:
      'While renovating our duplex, we stored our furniture in Magic Moving facilities for three months. Everything returned in pristine condition with zero dust or dampness. Without question, the most professional team for combined relocation and storage.',
  },
]

const categories = [
  { id: 'all', label: 'All Reviews' },
  { id: 'residential', label: 'House Moving' },
  { id: 'office', label: 'Office Relocations' },
  { id: 'intercounty', label: 'Inter-County Moves' },
  { id: 'storage', label: 'Storage & Warehousing' },
]

export default function TestimonialsPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredTestimonials =
    activeCategory === 'all'
      ? allTestimonials
      : allTestimonials.filter((t) => t.category === activeCategory)

  return (
    <div className="testi-page-wrapper">
      {/* ── 1. HERO SECTION ── */}
      <section className="testi-hero-section">
        <div className="testi-hero-container">
          <div className="testi-breadcrumbs">
            <Link href="/">Home</Link>
            <ChevronRight size={14} />
            <Link href="/about">About Us</Link>
            <ChevronRight size={14} />
            <span>Testimonials</span>
          </div>

          <div className="testi-badge-pill">
            <Sparkles size={14} color="#0180D4" />
            <span>VERIFIED CLIENT REVIEWS & EXPERIENCES</span>
          </div>

          <h1 className="testi-hero-h1">
            Why Clients Recommend Our Movers in Nairobi
          </h1>
          <p className="testi-hero-sub">
            Read verified reviews from Kenyan families, diplomats, and corporate enterprises who rely on Magic Moving as the top-rated movers in Nairobi for smooth, zero-scratch relocations.
          </p>

          <div className="testi-stats-row">
            <div className="testi-stat-card">
              <span className="stat-value">4.9 / 5</span>
              <div className="star-row">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="#FACC15" color="#FACC15" />
                ))}
              </div>
              <span className="stat-label">Google Verified Rating</span>
            </div>
            <div className="testi-stat-card">
              <span className="stat-value">25,000+</span>
              <span className="stat-label">Successful Nairobi Moves</span>
            </div>
            <div className="testi-stat-card">
              <span className="stat-value">99.8%</span>
              <span className="stat-label">Zero-Claim Track Record</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. FILTER TABS & TESTIMONIALS GRID ── */}
      <section className="testi-grid-section">
        <div className="testi-grid-container">
          {/* Category Tabs */}
          <div className="testi-filter-bar">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCategory(c.id)}
                className={`filter-btn ${activeCategory === c.id ? 'active' : ''}`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Reviews Grid */}
          <div className="reviews-cards-grid">
            {filteredTestimonials.map((t) => (
              <div key={t.id} className="review-white-card">
                <div className="card-top-row">
                  <div className="user-info">
                    <img src={t.avatar} alt={t.name} className="user-avatar" />
                    <div>
                      <h3 className="user-name">{t.name}</h3>
                      <p className="user-meta">{t.role} · {t.company}</p>
                    </div>
                  </div>
                  <div className="star-box">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} size={14} fill="#FACC15" color="#FACC15" />
                    ))}
                  </div>
                </div>

                <div className="impact-pill-wrap">
                  <span className="impact-pill">{t.impactBadge}</span>
                </div>

                <p className="review-quote-text">&ldquo;{t.quote}&rdquo;</p>
              </div>
            ))}
          </div>

          {/* Bottom CTA Card */}
          <div className="testi-cta-card">
            <h2 className="cta-serif-title">Ready for a Seamless, Stress-Free Relocation?</h2>
            <p className="cta-sub">
              Experience the white-glove relocation standard trusted by thousands across Kenya. Get your free moving quote in 2 minutes.
            </p>
            <div className="cta-actions">
              <Link href="/quote" className="cta-book-btn">
                <span>Get Your Free Moving Quote</span>
                <ArrowUpRight size={16} />
              </Link>
              <a href="tel:0728159980" className="cta-phone-btn">
                <Phone size={15} />
                <span>Call 0728 159 980</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .testi-page-wrapper {
          background-color: #EAF3FC;
          min-height: 100vh;
          padding: 120px 24px 80px;
          font-family: 'Host Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .testi-hero-container {
          max-width: 1080px;
          margin: 0 auto 48px;
          text-align: center;
        }
        .testi-breadcrumbs {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #64748B;
          margin-bottom: 20px;
        }
        .testi-breadcrumbs a {
          color: #64748B;
          text-decoration: none;
          transition: color 0.15s;
        }
        .testi-breadcrumbs a:hover {
          color: #0180D4;
        }
        .testi-badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #0180D4;
          background: rgba(1, 128, 212, 0.1);
          padding: 6px 14px;
          border-radius: 9999px;
          margin-bottom: 16px;
        }
        .testi-hero-h1 {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.4rem, 4.5vw, 3.8rem);
          font-weight: 400;
          color: #072042;
          line-height: 1.15;
          margin: 0 0 16px 0;
          letter-spacing: -0.02em;
        }
        .testi-hero-sub {
          font-size: 16px;
          color: #475569;
          line-height: 1.6;
          max-width: 680px;
          margin: 0 auto 36px;
        }
        .testi-stats-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 32px;
          flex-wrap: wrap;
        }
        .testi-stat-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 16px 28px;
          box-shadow: 0 4px 16px rgba(7, 32, 66, 0.04);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }
        .stat-value {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 1.8rem;
          color: #072042;
        }
        .stat-label {
          font-size: 12px;
          font-weight: 600;
          color: #64748B;
        }
        .star-row {
          display: flex;
          gap: 2px;
        }
        .testi-grid-container {
          max-width: 1280px;
          margin: 0 auto;
        }
        .testi-filter-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 36px;
        }
        .filter-btn {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          color: #475569;
          font-size: 13.5px;
          font-weight: 600;
          padding: 10px 20px;
          border-radius: 9999px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .filter-btn:hover {
          border-color: #0180D4;
          color: #0180D4;
        }
        .filter-btn.active {
          background: #0180D4;
          border-color: #0180D4;
          color: #FFFFFF;
        }
        .reviews-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 24px;
          margin-bottom: 56px;
        }
        .review-white-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 28px;
          box-shadow: 0 4px 20px rgba(7, 32, 66, 0.04);
          display: flex;
          flex-direction: column;
        }
        .card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .user-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
        }
        .user-name {
          font-size: 15px;
          font-weight: 700;
          color: #072042;
          margin: 0;
        }
        .user-meta {
          font-size: 12px;
          color: #64748B;
          margin: 2px 0 0 0;
        }
        .star-box {
          display: flex;
          gap: 2px;
        }
        .impact-pill-wrap {
          margin-bottom: 12px;
        }
        .impact-pill {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 700;
          color: #0180D4;
          background: rgba(1, 128, 212, 0.08);
          padding: 4px 10px;
          border-radius: 6px;
        }
        .review-quote-text {
          font-size: 14px;
          color: #334155;
          line-height: 1.6;
          margin: 0;
        }
        .testi-cta-card {
          background: #072042;
          border-radius: 24px;
          padding: 48px 36px;
          text-align: center;
          color: #FFFFFF;
        }
        .cta-serif-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2rem, 3.8vw, 2.8rem);
          font-weight: 400;
          margin: 0 0 12px 0;
        }
        .cta-sub {
          font-size: 15px;
          color: rgba(255, 255, 255, 0.85);
          max-width: 600px;
          margin: 0 auto 28px;
        }
        .cta-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .cta-book-btn {
          background: #0180D4;
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 700;
          padding: 14px 24px;
          border-radius: 9999px;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: background 0.15s ease;
        }
        .cta-book-btn:hover {
          background: #016cb3;
        }
        .cta-phone-btn {
          background: rgba(255, 255, 255, 0.1);
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 600;
          padding: 14px 24px;
          border-radius: 9999px;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: background 0.15s ease;
        }
        .cta-phone-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        @media (max-width: 768px) {
          .testi-page-wrapper {
            padding: 100px 16px 60px;
          }
          .reviews-cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
