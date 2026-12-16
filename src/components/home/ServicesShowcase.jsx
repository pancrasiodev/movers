'use client'
import React, { useState } from 'react'
import Link from 'next/link'

const servicesData = [
  {
    id: 'residential-moving',
    title: 'Residential House Moving',
    description:
      'Careful, efficient moving support for apartments, townhouses, and family homes across Nairobi and Kenya with certified packing, furniture protection, and full room setup.',
    image: '/images/service-residential-moving.webp',
    imageAlt: 'Magic Movers residential home moving crew handling furniture',
    href: '/services/residential-moving/',
  },
  {
    id: 'office-relocation',
    title: 'Office & Business Relocation',
    description:
      'Zero-downtime corporate relocations with color-coded workstation packing, IT server handling, and weekend execution.',
    image: '/images/service-office-relocation.webp',
    imageAlt: 'Magic Movers professional corporate and office moving team',
    href: '/services/office-relocation/',
  },
  {
    id: 'long-distance',
    title: 'Long-Distance & Inter-County Moving',
    description:
      'Reliable planning and closed-container transport for smooth inter-county relocations across Mombasa, Kisumu, Nakuru, Eldoret, and nationwide.',
    image: '/images/hero-scenic-magic-lorry-twilight.webp',
    imageAlt: 'Magic Movers long distance highway moving convoy',
    href: '/services/long-distance-movers/',
  },
  {
    id: 'international-moving',
    title: 'Cross-Border & Overseas Moves',
    description:
      'Worldwide relocation solutions featuring customs clearance documentation, export crating, air cargo, and ocean freight shipping.',
    image: '/images/hero-container-hoist-blue.webp',
    imageAlt: 'Magic Movers international cross-border relocation freight convoy',
    href: '/services/international-moving/',
  },
  {
    id: 'commercial-moving',
    title: 'Commercial Fleet & Supply Chain Haulage',
    description:
      'Tailored logistics for retail stores, hospitality chains, and industrial facilities with heavy-duty enclosed fleet trucks.',
    image: '/images/team-fleet-crew.webp',
    imageAlt: 'Magic Movers commercial freight trucks and moving crew',
    href: '/services/commercial-movers/',
  },
  {
    id: 'warehousing-crating',
    title: 'Secure Storage & Custom Crating',
    description:
      '24/7 guarded storage facilities with custom-built wooden crates for delicate antiques, fine art, and high-value cargo.',
    image: '/images/overview-crates-truck.webp',
    imageAlt: 'Magic Movers branded storage crates loaded in moving truck',
    href: '/services/',
  },
]

export default function ServicesShowcase() {
  const [hoveredIdx, setHoveredIdx] = useState(0)

  return (
    <section className="minimal-services-list-section" id="services">
      <div className="minimal-services-container">
        {/* ── Top Header Row: Left "Services from Top Movers in Nairobi" | Right Description ── */}
        <div className="minimal-services-header">
          <h2 className="minimal-services-title">Services from Top Movers in Nairobi</h2>
          <p className="minimal-services-subtitle">
            Ranked among premier moving companies in Nairobi, our solutions provide speed, white-glove care, and reliability across Kenya.
          </p>
        </div>

        {/* ── Clean Horizontal Divider Rows ── */}
        <div className="minimal-services-list">
          {servicesData.map((service, idx) => {
            const isHovered = hoveredIdx === idx
            return (
              <div
                key={service.id}
                className={`minimal-service-row ${isHovered ? 'is-active' : ''}`}
                onMouseEnter={() => setHoveredIdx(idx)}
              >
                {/* Left: Service Name */}
                <div className="service-row-title-col">
                  <Link href={service.href} className="service-row-title-link">
                    <h3 className="service-row-title">{service.title}</h3>
                  </Link>
                </div>

                {/* Center: Floating Preview Thumbnail */}
                <div className="service-row-preview-col" aria-hidden="true">
                  <div className={`service-preview-thumb-wrap ${isHovered ? 'is-visible' : ''}`}>
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="service-preview-thumb-img"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Right: White Pill "Learn more ↗" Button */}
                <div className="service-row-action-col">
                  <Link
                    href={service.href}
                    className="service-learn-more-pill"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '22px',
                      backgroundColor: '#FFFFFF',
                      color: '#072042',
                      borderRadius: '9999px',
                      padding: '16px 28px',
                      fontFamily: "'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif",
                      fontSize: '14.5px',
                      fontWeight: 500,
                      letterSpacing: '-0.01em',
                      textDecoration: 'none',
                      transition: 'all 0.22s ease',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span className="service-learn-more-text">Learn more</span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="pill-arrow-icon"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style jsx>{`
        .minimal-services-list-section {
          width: 100%;
          background: #EAF3FC;
          padding: 72px 24px 120px;
          box-sizing: border-box;
        }

        .minimal-services-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
        }

        /* ── Top Header: Large "Services." on Left | Description on Right ── */
        .minimal-services-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 40px;
          margin-bottom: 56px;
        }

        .minimal-services-title {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(2rem, 3.4vw, 52px);
          font-weight: 400;
          line-height: 1.02;
          letter-spacing: -0.6px;
          text-transform: uppercase;
          color: #072042;
          margin: 0;
        }

        .minimal-services-subtitle {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14.5px;
          font-weight: 400;
          line-height: 1.55;
          color: #4A6587;
          max-width: 350px;
          margin: 0 0 8px 0;
          text-align: left;
        }

        /* ── Horizontal Service Rows List ── */
        .minimal-services-list {
          width: 100%;
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(7, 32, 66, 0.1);
        }

        .minimal-service-row {
          width: 100%;
          min-height: 118px;
          padding: 24px 0;
          box-sizing: border-box;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr auto;
          align-items: center;
          gap: 24px;
          border-bottom: 1px solid rgba(7, 32, 66, 0.1);
          transition: background-color 0.25s ease;
        }

        .service-row-title-col {
          display: flex;
          align-items: center;
        }

        .service-row-title-link {
          text-decoration: none;
          color: inherit;
          display: inline-block;
        }

        .service-row-title {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(1.85rem, 2.5vw, 34px);
          font-weight: 400;
          line-height: 1.08;
          letter-spacing: -0.5px;
          text-transform: uppercase;
          color: #072042;
          margin: 0;
          transition: color 0.2s ease, transform 0.25s ease;
        }

        .minimal-service-row:hover .service-row-title {
          color: #0180D4;
          transform: translateX(4px);
        }

        /* Center Preview Image Thumbnail */
        .service-row-preview-col {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .service-preview-thumb-wrap {
          width: 116px;
          height: 66px;
          border-radius: 10px;
          overflow: hidden;
          opacity: 0;
          transform: scale(0.88) translateY(4px);
          transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
          background: #D6E8FA;
        }

        .service-preview-thumb-wrap.is-visible {
          opacity: 1;
          transform: scale(1) translateY(0);
        }

        .service-preview-thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        /* Right Action Column: White Pill "Learn more ↗" */
        .service-row-action-col {
          display: flex;
          align-items: center;
          justify-content: flex-end;
        }

        .service-learn-more-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          background: #FFFFFF;
          color: #072042;
          border-radius: 9999px;
          padding: 16px 28px;
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14.5px;
          font-weight: 500;
          letter-spacing: -0.01em;
          text-decoration: none;
          transition: background 0.22s ease, color 0.22s ease, transform 0.22s ease;
          white-space: nowrap;
        }

        .minimal-service-row:hover :global(.service-learn-more-pill),
        :global(.service-learn-more-pill:hover) {
          background-color: #0180D4 !important;
          color: #FFFFFF !important;
          transform: translateY(-1px);
        }

        .pill-arrow-icon {
          transition: transform 0.22s ease;
          flex-shrink: 0;
        }

        .minimal-service-row:hover .pill-arrow-icon,
        .service-learn-more-pill:hover .pill-arrow-icon {
          transform: translate(2px, -2px);
        }

        /* ── Responsive Breakpoints ── */
        @media (max-width: 960px) {
          .minimal-services-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 18px;
            margin-bottom: 40px;
          }

          .minimal-services-subtitle {
            max-width: 480px;
          }

          .minimal-service-row {
            grid-template-columns: 1fr auto;
            min-height: 96px;
          }

          .service-row-preview-col {
            display: none;
          }
        }

        @media (max-width: 600px) {
          .minimal-services-list-section {
            padding: 48px 16px 80px;
          }

          .minimal-services-title {
            font-size: 2.15rem !important;
            letter-spacing: -0.5px !important;
            line-height: 1.04 !important;
          }

          .minimal-service-row {
            grid-template-columns: 1fr auto !important;
            align-items: center !important;
            gap: 16px !important;
            padding: 18px 0 !important;
          }

          .service-row-title {
            font-size: 1.65rem !important;
            line-height: 1.1 !important;
          }

          .service-row-action-col {
            justify-content: flex-end !important;
            flex-shrink: 0 !important;
          }

          .service-learn-more-pill {
            padding: 0 !important;
            width: 42px !important;
            height: 42px !important;
            border-radius: 9999px !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 0 !important;
            flex-shrink: 0 !important;
            box-shadow: 0 2px 8px rgba(7, 32, 66, 0.08) !important;
          }

          .service-learn-more-text {
            display: none !important;
          }

          .pill-arrow-icon {
            width: 17px !important;
            height: 17px !important;
          }
        }
      `}</style>
    </section>
  )
}
