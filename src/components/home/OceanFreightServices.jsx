'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  CheckCircle2,
  Home,
  Truck,
  Building2,
  Compass,
  Box,
  Warehouse,
} from 'lucide-react'

const services = [
  {
    id: 'residential',
    num: '01',
    title: 'Local Residential Moving',
    tagline: 'We are a residential moving company, ranked the best movers in Nairobi.',
    category: 'Residential Division',
    icon: Home,
    bullets: [
      'Ranked the best house movers in Nairobi and surrounding areas.',
      'White-glove packing, protective wrapping, and careful furniture handling.',
      'Dedicated moving supervisors ensuring a smooth, stress-free move.',
    ],
    btnText: 'Read More',
    href: '/services/residential-moving/',
    image: '/images/overview-residential-move.webp',
    imageAlt: 'Magic Movers residential moving crew unloading wrapped furniture at home',
  },
  {
    id: 'long-distance',
    num: '02',
    title: 'Long Distance Moving',
    tagline: 'Looking for long distance movers? Embark on a journey beyond Nairobi with confidence.',
    category: 'Nationwide Transit',
    icon: Truck,
    bullets: [
      'Nationwide inter-county relocations across Kenya with dedicated routes.',
      'Heavy-duty closed container trucks with real-time GPS telemetry.',
      'Scheduled departure and guaranteed on-time delivery commitments.',
    ],
    btnText: 'Read More',
    href: '/services/long-distance-movers/',
    image: '/images/hero-convoy-sunset-hd.webp',
    imageAlt: 'Magic Movers highway freight convoy for long distance relocation',
  },
  {
    id: 'office',
    num: '03',
    title: 'Office Relocation',
    tagline: 'Looking for office relocation experts? Let Leading Movers in Nairobi be your compass.',
    category: 'Corporate Relocation',
    icon: Building2,
    bullets: [
      'Zero-downtime office moves executed over weekends or after hours.',
      'Safe packing and handling of IT workstations, servers, and confidential files.',
      'Systematic workstation labeling, disassembly, and floorplan setup.',
    ],
    btnText: 'Read More',
    href: '/services/office-relocation/',
    image: '/images/service-office-relocation.webp',
    imageAlt: 'Magic Movers dedicated commercial and corporate office relocation crew packing study',
  },
  {
    id: 'international',
    num: '04',
    title: 'International Moving',
    tagline: 'Global moves require global expertise. Our international moving services cover every aspect of your move.',
    category: 'Global Relocation',
    icon: Compass,
    bullets: [
      'End-to-end worldwide relocation with dedicated customs clearance assistance.',
      'Air cargo priority freight and full ocean container shipping (FCL/LCL).',
      'Comprehensive door-to-door transit protection and overseas delivery partners.',
    ],
    btnText: 'Read More',
    href: '/services/international-moving/',
    image: '/images/service-crossborder-convoy.webp',
    imageAlt: 'Magic Movers international cross-border cargo and relocation fleet convoy',
  },
  {
    id: 'commercial',
    num: '05',
    title: 'Commercial Moving',
    tagline: 'Ready to make your business move seamless and stress-free? Trust Magic Movers to handle every detail with precision.',
    category: 'Commercial Fleet',
    icon: Box,
    bullets: [
      'Tailored solutions for retail, hospitality, industrial, and institutional moves.',
      'Modern company-owned fleet of specialized tail-lift box trucks.',
      'Dedicated logistical project managers and heavy equipment transport.',
    ],
    btnText: 'Read More',
    href: '/services/commercial-movers/',
    image: '/images/service-commercial-move.webp',
    imageAlt: 'Magic Movers commercial heavy freight trucks and containers on transit route',
  },
  {
    id: 'storage',
    num: '06',
    title: 'Storage & Warehousing',
    tagline: 'We offer storage and warehousing solutions, providing a secure haven for your belongings.',
    category: 'Secure Warehousing',
    icon: Warehouse,
    bullets: [
      '24/7 CCTV-monitored, clean, pest-controlled storage facilities.',
      'Flexible short-term and long-term private storage unit options.',
      'Reusable durable moving crates and digital inventory tracking.',
    ],
    btnText: 'Read More',
    href: '/services/storage-and-warehousing/',
    image: '/images/overview-crates-truck.webp',
    imageAlt: 'Magic Movers secure storage crates and warehouse handling',
  },
]

export default function OceanFreightServices() {
  return (
    <section className="ocean-services-section" id="services">
      <div className="ocean-services-container">
        {/* ── Section Header ── */}
        <div className="ocean-services-header">
          <span className="ocean-pill-badge">Our Services</span>
          <h2 className="ocean-main-title">Professional Moving & Relocation Services</h2>
          <p className="ocean-header-sub">
            Ranked the leading movers in Nairobi — delivering white-glove residential, commercial, nationwide, and international relocations.
          </p>
        </div>

        {/* ── Sticky Flip-Over Stacking Cards Deck ── */}
        <div className="sticky-cards-stack">
          {services.map((item, index) => {
            const Icon = item.icon
            // Inverted alternating layout: 1st card image left, 2nd card image right, etc.
            const isImageLeft = index % 2 === 0
            return (
              <div
                key={item.id}
                id={`service-card-${item.id}`}
                className="sticky-card-item"
                style={{
                  top: `calc(105px + ${index * 16}px)`,
                  zIndex: index + 1,
                }}
              >
                <div
                  className={`card-inner-grid ${
                    isImageLeft ? 'layout-image-left' : 'layout-image-right'
                  }`}
                >
                  {/* Info Column */}
                  <div className="card-info-col">
                    <div className="card-top-meta">
                      <div className="service-icon-pill">
                        <Icon size={18} color="#0180D4" />
                        <span className="meta-num">{item.num}</span>
                      </div>
                      <span className="meta-tag">Certified Movers</span>
                    </div>

                    <h3 className="card-service-title">{item.title}</h3>
                    <p className="card-service-tagline">{item.tagline}</p>

                    <ul className="card-bullets-list">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx} className="card-bullet-row">
                          <CheckCircle2 size={16} className="bullet-check" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="card-actions-row">
                      <Link
                        href={item.href}
                        className="card-cta-btn btn-primary-blue"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          backgroundColor: '#0180D4',
                          color: '#FFFFFF',
                          borderRadius: '12px',
                          padding: '13px 26px',
                          fontSize: '13.5px',
                          fontWeight: 700,
                          textDecoration: 'none',
                          boxShadow: '0 4px 14px rgba(1, 128, 212, 0.35)',
                          border: '1.5px solid #0180D4',
                          cursor: 'pointer',
                        }}
                      >
                        <span>{item.btnText}</span>
                        <ArrowUpRight size={15} />
                      </Link>

                      <Link
                        href="/quote/"
                        className="card-cta-btn btn-secondary-outline"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          backgroundColor: '#FFFFFF',
                          color: '#0180D4',
                          borderRadius: '12px',
                          padding: '13px 26px',
                          fontSize: '13.5px',
                          fontWeight: 700,
                          textDecoration: 'none',
                          border: '1.5px solid #0180D4',
                          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                          cursor: 'pointer',
                        }}
                      >
                        <span>Get A Quote</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>

                  {/* Visual Showcase Photo */}
                  <div className="card-visual-col">
                    <div className="visual-frame">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="service-photo"
                      />
                      <div className="visual-watermark-chip">
                        <span>{item.category || 'Magic Movers Fleet'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style jsx>{`
        .ocean-services-section {
          width: 100%;
          background: #F8F9FA;
          padding: 88px 0 120px;
          position: relative;
        }

        .ocean-services-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          width: 100%;
          box-sizing: border-box;
        }

        /* ── Header ── */
        .ocean-services-header {
          text-align: center;
          margin-bottom: 56px;
          max-width: 860px;
          margin-left: auto;
          margin-right: auto;
        }

        .ocean-pill-badge {
          display: inline-flex;
          align-items: center;
          background: #0E1015;
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.05em;
          padding: 6px 18px;
          border-radius: 9999px;
          margin-bottom: 18px;
          text-transform: uppercase;
        }

        .ocean-main-title {
          font-family: 'Sora', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(2.2rem, 3.8vw, 3.1rem);
          font-weight: 700;
          color: #0D1117;
          letter-spacing: -0.03em;
          line-height: 1.2;
          margin: 0 0 16px 0;
        }

        .ocean-header-sub {
          font-size: 15.5px;
          color: #4B5563;
          line-height: 1.6;
          margin: 0 0 28px 0;
        }

        /* Quick Filter Tab Pills */
        .services-filter-tabs {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 10px;
        }

        .filter-tab-pill {
          background: #FFFFFF;
          border: 1px solid rgba(0, 0, 0, 0.08);
          color: #475569;
          font-size: 12.5px;
          font-weight: 600;
          padding: 7px 18px;
          border-radius: 9999px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
        }

        .filter-tab-pill:hover,
        .filter-tab-pill.active {
          background: #0180D4;
          color: #FFFFFF;
          border-color: #0180D4;
          box-shadow: 0 4px 12px rgba(1, 128, 212, 0.3);
          transform: translateY(-1px);
        }

        /* ── Sticky Stacking Cards Container ── */
        .sticky-cards-stack {
          position: relative;
          padding-bottom: 40px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        /* Individual Card that sticks & flips over previous */
        .sticky-card-item {
          position: sticky;
          background: #FFFFFF;
          border-radius: 28px;
          border: 1px solid rgba(0, 0, 0, 0.08);
          box-shadow: 0 14px 40px -10px rgba(0, 0, 0, 0.09);
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          margin-bottom: 28px;
        }

        .sticky-card-item:hover {
          box-shadow: 0 20px 50px -10px rgba(1, 128, 212, 0.16);
        }

        .card-inner-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          padding: 44px 48px;
          align-items: center;
          min-height: 470px;
        }

        /* ── Alternating Inverted Layout ── */
        /* Card 1, 3, 5: Image Left, Info Right */
        .layout-image-left .card-visual-col {
          order: 1;
        }
        .layout-image-left .card-info-col {
          order: 2;
        }

        /* Card 2, 4, 6: Info Left, Image Right */
        .layout-image-right .card-info-col {
          order: 1;
        }
        .layout-image-right .card-visual-col {
          order: 2;
        }

        /* Info Column */
        .card-info-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          width: 100%;
        }

        .card-top-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .service-icon-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(1, 128, 212, 0.08);
          border: 1px solid rgba(1, 128, 212, 0.16);
          padding: 5px 12px;
          border-radius: 9999px;
        }

        .meta-num {
          font-family: 'Sora', sans-serif;
          font-size: 12px;
          font-weight: 800;
          color: #0180D4;
        }

        .meta-tag {
          font-size: 11.5px;
          font-weight: 700;
          color: #64748B;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .card-service-title {
          font-family: 'Sora', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(1.6rem, 2.4vw, 2.1rem);
          font-weight: 700;
          color: #0D1117;
          letter-spacing: -0.025em;
          margin: 0 0 10px 0;
          line-height: 1.25;
        }

        .card-service-tagline {
          font-size: 15px;
          color: #4B5563;
          line-height: 1.6;
          margin: 0 0 24px 0;
          font-weight: 500;
        }

        .card-bullets-list {
          list-style: none;
          padding: 0;
          margin: 0 0 32px 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
        }

        .card-bullet-row {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          line-height: 1.5;
          color: #334155;
        }

        :global(.bullet-check) {
          color: #0180D4 !important;
          flex-shrink: 0;
          margin-top: 3px;
        }

        .card-actions-row {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        :global(.card-cta-btn) {
          display: inline-flex !important;
          align-items: center !important;
          gap: 8px !important;
          border-radius: 12px !important;
          padding: 13px 26px !important;
          font-size: 13.5px !important;
          font-weight: 700 !important;
          text-decoration: none !important;
          transition: all 0.2s ease !important;
          cursor: pointer !important;
        }

        :global(.card-cta-btn.btn-primary-blue) {
          background-color: #0180D4 !important;
          color: #FFFFFF !important;
          border: 1.5px solid #0180D4 !important;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.35) !important;
        }

        :global(.card-cta-btn.btn-primary-blue:hover) {
          background-color: #006BB3 !important;
          border-color: #006BB3 !important;
          color: #FFFFFF !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 6px 18px rgba(1, 128, 212, 0.5) !important;
        }

        :global(.card-cta-btn.btn-secondary-outline) {
          background-color: #FFFFFF !important;
          color: #0180D4 !important;
          border: 1.5px solid #0180D4 !important;
        }

        :global(.card-cta-btn.btn-secondary-outline:hover) {
          background-color: #0180D4 !important;
          border-color: #0180D4 !important;
          color: #FFFFFF !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 6px 16px rgba(1, 128, 212, 0.35) !important;
        }

        /* ── Equal Visual Column & Photo Sizing across all cards ── */
        .card-visual-col {
          width: 100%;
          height: 380px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .visual-frame {
          position: relative;
          width: 100%;
          height: 380px;
          border-radius: 22px;
          overflow: hidden;
          background: #031B4D;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
        }

        .service-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.4s ease;
        }

        .visual-frame:hover .service-photo {
          transform: scale(1.04);
        }

        .visual-watermark-chip {
          position: absolute;
          bottom: 16px;
          right: 16px;
          background: rgba(14, 16, 21, 0.76);
          backdrop-filter: blur(8px);
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          letter-spacing: 0.03em;
        }

        /* ── Responsive ── */
        @media (max-width: 991px) {
          .card-inner-grid {
            grid-template-columns: 1fr;
            padding: 32px 24px;
            gap: 28px;
            min-height: auto;
          }

          .sticky-card-item {
            position: relative !important;
            top: 0 !important;
            margin-bottom: 24px;
          }

          .layout-image-left .card-info-col,
          .layout-image-right .card-info-col {
            order: 1 !important;
          }

          .layout-image-left .card-visual-col,
          .layout-image-right .card-visual-col {
            order: 2 !important;
            height: 270px;
          }

          .visual-frame {
            height: 270px;
          }

          .service-photo {
            height: 270px;
          }
        }

        @media (max-width: 576px) {
          .layout-image-left .card-visual-col,
          .layout-image-right .card-visual-col {
            height: 220px;
          }

          .visual-frame {
            height: 220px;
          }

          .service-photo {
            height: 220px;
          }
        }
      `}</style>
    </section>
  )
}
