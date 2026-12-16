'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Phone,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Box,
  Truck,
  Building2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import {
  MeetMagicMoversSection,
  GoogleReviewsSection,
  PreFooterSection,
} from '../home'
import { servicesData } from '../../data/servicesData'

const featureThumbnails = [
  '/images/service-office-relocation.webp',
  '/images/crew-carpentry-tools.webp',
  '/images/overview-crates-truck.webp',
  '/images/process-residential-truck.webp',
]

const processStepImages = [
  {
    image: '/images/overview-crates-truck.webp',
    alt: 'Magic Movers move planning and survey team',
  },
  {
    image: '/images/crew-blanket-wrapping.webp',
    alt: 'Magic Movers crew wrapping and protecting furniture with blankets',
  },
  {
    image: '/images/process-residential-truck.webp',
    alt: 'Magic Movers closed container truck in road transit',
  },
  {
    image: '/images/crew-sofa-carry.webp',
    alt: 'Magic Movers unloading and careful room setup',
  },
]

export default function ServiceDetailView({ service }) {
  const [activeFaq, setActiveFaq] = useState(0)
  const [hoveredFeatIdx, setHoveredFeatIdx] = useState(0)

  if (!service) {
    return (
      <div style={{ padding: '120px 24px', textAlign: 'center', background: '#EAF3FC', color: '#0A1931' }}>
        <h2>Service Not Found</h2>
        <Link href="/services/" style={{ color: '#0180D4' }}>View All Services</Link>
      </div>
    )
  }

  const quoteUrl = `/quote/?service=${encodeURIComponent(service.slug)}`

  // Select up to 2 other services for internal linking (matching Framer template)
  const relatedServices = Object.values(servicesData)
    .filter((s) => s.slug !== service.slug)
    .slice(0, 2)

  // Service FAQs fallback
  const faqs = service.faqs || [
    {
      q: 'Do you provide packing materials and furniture blankets?',
      a: 'Yes, Magic Movers supplies all premium packing materials including heavy-duty cartons, wardrobe boxes with hanger rails, cellular bubble wrap, adhesive tape, and clean quilted blankets.',
    },
    {
      q: 'How long does a standard move take?',
      a: 'Standard relocations within Nairobi are completed in a single day. Our team arrives promptly at 7:30 AM, packs and loads by midday, and completes offloading and room setup by late afternoon.',
    },
    {
      q: 'Are my household items insured during transit?',
      a: 'Yes, every move is backed by comprehensive Goods-in-Transit insurance, giving you total peace of mind from doorstep to doorstep.',
    },
    {
      q: 'How far in advance should I book my move?',
      a: 'We recommend booking 2 to 4 days in advance, although our standby fleet can frequently accommodate same-day emergency requests.',
    },
  ]

  return (
    <div className="service-page-root">
      {/* ── 1. MAGIC MOVING SINGLE SERVICE HERO (MATCHING USER SCREENSHOT & FRAMER INSP0) ── */}
      <div className="magic-service-hero-stage">
        <section className="magic-service-hero-card">
          <div className="magic-service-hero-bg">
            <img
              src={service.heroImage || '/images/overview-residential-move.webp'}
              alt={service.heroTitle || service.title}
              className="magic-service-hero-img"
              onError={(e) => {
                e.currentTarget.src = '/images/overview-residential-move.webp'
              }}
            />
            <div className="magic-service-hero-overlay" aria-hidden="true" />
          </div>

          <div className="magic-service-hero-container">
            <div className="magic-service-hero-bottom-row">
              <div className="magic-service-hero-text-col">
                <h1 className="magic-service-hero-h1">{service.heroTitle || service.title}</h1>
                <p className="magic-service-hero-desc">
                  {service.leadText ||
                    'Secure, climate-controlled, and highly monitored facilities for short or long-term asset custody.'}
                </p>
                <div className="magic-service-hero-cta-row">
                  <Link
                    href={quoteUrl}
                    className="service-hero-quote-btn"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#0180D4',
                      color: '#FFFFFF',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      padding: '13px 26px',
                      borderRadius: '9999px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 18px rgba(1, 128, 212, 0.45)',
                    }}
                  >
                    <span>Start Moving</span>
                    <ArrowRight size={16} />
                  </Link>
                  <a href="tel:0728159980" className="service-hero-phone-btn">
                    <Phone size={15} />
                    <span>Call 0728 159 980</span>
                  </a>
                </div>
              </div>

              <div className="magic-service-hero-action-col">
                <Link href="/services" className="magic-service-back-link">
                  <ArrowLeft size={16} />
                  <span>Back to Service</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── 2. WHY US / MAGIC MOVING STAT CARDS (EXACT REPLICA OF USER IMAGE 1) ── */}
      <section className="service-why-us-section">
        <div className="section-container">
          <div className="service-stat-cards-grid">
            <div className="service-stat-card">
              <span className="service-stat-num">15+</span>
              <p className="service-stat-desc">
                Service Areas: Reliable moving support across neighborhoods and nearby cities.
              </p>
            </div>
            <div className="service-stat-card">
              <span className="service-stat-num">100%</span>
              <p className="service-stat-desc">
                Skilled Movers. Expert movers trained in safe packing and transport.
              </p>
            </div>
            <div className="service-stat-card">
              <span className="service-stat-num">24/7</span>
              <p className="service-stat-desc">
                Customer Support. Fast help and booking assistance whenever needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. CORE CAPABILITIES (HOMEPAGE SERVICES SHOWCASE DESIGN) ── */}
      {service.features && service.features.length > 0 && (
        <section className="minimal-services-list-section" id="service-features">
          <div className="section-container">
            {/* Top Header Row: Left Heading | Right Description */}
            <div className="minimal-services-header">
              <h2 className="minimal-services-title">
                {service.capabilitiesHeading || `Why Choose Our ${service.title}`}
              </h2>
              <p className="minimal-services-subtitle">
                {service.capabilitiesSub ||
                  'Every relocation is carried out by vetted full-time academy craftsmen equipped with specialized protective materials and dedicated closed-body vehicles.'}
              </p>
            </div>

            {/* Horizontal Divider Rows */}
            <div className="minimal-services-list">
              {service.features.map((feat, idx) => {
                const isHovered = hoveredFeatIdx === idx
                const thumbImg =
                  feat.image ||
                  featureThumbnails[idx % featureThumbnails.length]

                return (
                  <div
                    key={idx}
                    className={`minimal-service-row ${isHovered ? 'is-active' : ''}`}
                    onMouseEnter={() => setHoveredFeatIdx(idx)}
                  >
                    {/* Left: Feature Title & Description */}
                    <div className="service-row-title-col">
                      <h3 className="service-row-title">{feat.title}</h3>
                      <p className="service-row-desc">{feat.desc}</p>
                    </div>

                    {/* Center: Floating Preview Thumbnail */}
                    <div className="service-row-preview-col" aria-hidden="true">
                      <div className={`service-preview-thumb-wrap ${isHovered ? 'is-visible' : ''}`}>
                        <img
                          src={thumbImg}
                          alt={feat.title}
                          className="service-preview-thumb-img"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Right: White Pill "Book Move" Button */}
                    <div className="service-row-action-col">
                      <Link
                        href={quoteUrl}
                        className="service-learn-more-pill"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '14px',
                          backgroundColor: '#FFFFFF',
                          color: '#072042',
                          borderRadius: '9999px',
                          padding: '14px 26px',
                          fontFamily: "'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif",
                          fontSize: '14px',
                          fontWeight: 600,
                          textDecoration: 'none',
                          transition: 'all 0.22s ease',
                          whiteSpace: 'nowrap',
                          boxShadow: '0 2px 10px rgba(7, 32, 66, 0.05)',
                        }}
                      >
                        <span className="service-learn-more-text">Book Move</span>
                        <ArrowRight size={15} className="pill-arrow-icon" />
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── 4. OPERATIONAL PROCESS (HOMEPAGE ALTERNATING TIMELINE LAYOUT) ── */}
      {service.process && service.process.length > 0 && (
        <section className="cardfly-our-process-section" id="service-process">
          <div className="section-container">
            {/* Top Header Row: Left Process Heading | Right Description */}
            <div className="our-process-header-row">
              <h2 className="our-process-heading">
                {service.processHeading || `How Our ${service.title} Process Operates`}
              </h2>
              <p className="our-process-subtext">
                {service.processSub ||
                  'A seamless 4-step relocation protocol ensuring prompt arrival, delicate handling, road safety, and same-day room setup.'}
              </p>
            </div>

            {/* 4-Step Alternating Timeline Grid with Center Vertical Line & Badges */}
            <div className="our-process-timeline">
              {/* Continuous Vertical Center Line */}
              <div className="timeline-center-line" aria-hidden="true" />

              {service.process.map((step, idx) => {
                const isImageLeft = idx % 2 === 0
                const stepImg =
                  step.image ||
                  processStepImages[idx % processStepImages.length].image
                const stepImgAlt =
                  step.imageAlt ||
                  processStepImages[idx % processStepImages.length].alt ||
                  step.title
                const stepNum =
                  step.step || String(idx + 1).padStart(2, '0')

                return (
                  <div key={idx} className="timeline-step-row">
                    {/* Left Column */}
                    <div className={`timeline-col timeline-col-left ${isImageLeft ? 'timeline-col-photo' : 'timeline-col-text'}`}>
                      {isImageLeft ? (
                        <div className="process-photo-card">
                          <img
                            src={stepImg}
                            alt={stepImgAlt}
                            className="process-photo-img"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="process-text-block">
                          <h3 className="process-step-title">{step.title}</h3>
                          <p className="process-step-desc">{step.desc}</p>
                        </div>
                      )}
                    </div>

                    {/* Center Column: Numbered Badge on the Vertical Line */}
                    <div className="timeline-col-center">
                      <div className="timeline-number-badge">
                        <span>{stepNum}</span>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className={`timeline-col timeline-col-right ${isImageLeft ? 'timeline-col-text' : 'timeline-col-photo'}`}>
                      {isImageLeft ? (
                        <div className="process-text-block">
                          <h3 className="process-step-title">{step.title}</h3>
                          <p className="process-step-desc">{step.desc}</p>
                        </div>
                      ) : (
                        <div className="process-photo-card">
                          <img
                            src={stepImg}
                            alt={stepImgAlt}
                            className="process-photo-img"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── 5. MEET MAGIC MOVERS (HOMEPAGE DESIGN) ── */}
      <MeetMagicMoversSection videoSrc="https://youtu.be/4bS-7cGUtG4" />

      {/* ── 6. VERIFIED GOOGLE CUSTOMER REVIEWS (HOMEPAGE DESIGN) ── */}
      <GoogleReviewsSection />

      {/* ── 7. SERVICE-SPECIFIC FAQS (ACCORDION ON #EAF3FC) ── */}
      <section className="service-faqs-section">
        <div className="section-container">
          <div className="faqs-header">
            <span className="service-pill-badge">FAQS</span>
            <h2 className="faqs-main-title">
              {service.faqHeading || `Frequently Asked Questions About ${service.title}`}
            </h2>
          </div>

          <div className="faqs-list-wrapper">
            {faqs.map((faq, idx) => {
              const isActive = activeFaq === idx
              return (
                <div
                  key={idx}
                  className={`faq-row-item ${isActive ? 'row-active' : ''}`}
                  onMouseEnter={() => setActiveFaq(idx)}
                  onClick={() => setActiveFaq(activeFaq === idx ? -1 : idx)}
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

      {/* ── 8. RELATED SERVICES (INTERNAL LINKING) ── */}
      <section className="related-services-section">
        <div className="section-container">
          <div className="related-services-header">
            <span className="service-pill-badge">EXPLORE MORE</span>
            <h2 className="related-services-title">Related Relocation Services</h2>
          </div>

          <div className="related-services-grid">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="related-service-card"
              >
                <div className="related-service-img-wrap">
                  <img
                    src={rel.heroImage || '/images/overview-residential-move.webp'}
                    alt={rel.heroTitle || rel.title}
                    className="related-service-img"
                    onError={(e) => {
                      e.currentTarget.src = '/images/overview-residential-move.webp'
                    }}
                  />
                </div>
                <div className="related-service-info-row">
                  <h3 className="related-service-name">{rel.title}</h3>
                  <span className="related-service-arrow">
                    <ArrowRight size={20} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. PRE-FOOTER (HOMEPAGE DESIGN) ── */}
      <PreFooterSection />

      {/* ── SCOPED CSS STYLING (EXACT #EAF3FC PALETTE & INSTRUMENT SERIF TYPOGRAPHY) ── */}
      <style jsx>{`
        .service-page-root {
          background-color: #EAF3FC;
          color: #0A1931;
          min-height: 100vh;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .section-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        /* ── 1. MAGIC MOVING SINGLE SERVICE HERO ── */
        .magic-service-hero-stage {
          width: 100%;
          padding: 20px 24px 8px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          background: #EAF3FC;
        }

        .magic-service-hero-card {
          position: relative;
          width: 100%;
          max-width: 1400px;
          height: 480px;
          min-height: 440px;
          border-radius: 28px;
          overflow: hidden;
          background: #000000;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.1);
        }

        .magic-service-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border-radius: 28px;
          overflow: hidden;
          z-index: 1;
        }

        .magic-service-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        .magic-service-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.45) 50%, rgba(0, 0, 0, 0.88) 100%);
        }

        .magic-service-hero-container {
          position: relative;
          z-index: 2;
          width: 100%;
          padding: 0 48px 48px;
          box-sizing: border-box;
        }

        .magic-service-hero-bottom-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
        }

        .magic-service-hero-text-col {
          max-width: 780px;
        }

        .magic-service-hero-h1 {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.4rem, 4.8vw, 3.6rem);
          font-weight: 400;
          color: #FFFFFF;
          margin: 0;
          line-height: 1.08;
          letter-spacing: -0.02em;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.5);
        }

        .magic-service-hero-desc {
          font-size: 1.05rem;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.9);
          margin: 14px 0 0;
          max-width: 680px;
        }

        .magic-service-hero-cta-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 22px;
          flex-wrap: wrap;
        }

        :global(.service-hero-quote-btn) {
          display: inline-flex !important;
          align-items: center !important;
          gap: 8px !important;
          background: #0180D4 !important;
          color: #FFFFFF !important;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif !important;
          font-size: 0.95rem !important;
          font-weight: 700 !important;
          padding: 13px 26px !important;
          border-radius: 9999px !important;
          text-decoration: none !important;
          transition: all 0.2s ease !important;
          box-shadow: 0 4px 18px rgba(1, 128, 212, 0.45) !important;
        }

        :global(.service-hero-quote-btn:hover) {
          background: #026bb0 !important;
          color: #FFFFFF !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 8px 24px rgba(1, 128, 212, 0.55) !important;
        }

        .service-hero-phone-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          color: #FFFFFF !important;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          padding: 12px 24px;
          border-radius: 9999px;
          text-decoration: none;
          transition: all 0.2s ease;
          border: 1px solid rgba(255, 255, 255, 0.35);
        }

        .service-hero-phone-btn:hover {
          background: rgba(255, 255, 255, 0.28);
          color: #FFFFFF !important;
        }

        .magic-service-hero-action-col {
          flex-shrink: 0;
        }

        .magic-service-back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.85);
          text-decoration: none;
          transition: all 0.2s ease;
          padding: 8px 16px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
        }

        .magic-service-back-link:hover {
          color: #FFFFFF;
          background: rgba(255, 255, 255, 0.2);
          transform: translateX(-3px);
        }

        /* ── 2. WHY US / MAGIC MOVING STAT CARDS (IMAGE 1 DESIGN) ── */
        .service-why-us-section {
          padding: 44px 0 20px;
          background: #EAF3FC;
        }

        .service-stat-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .service-stat-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 40px 36px;
          box-shadow: 0 4px 20px rgba(10, 25, 49, 0.05);
          border: none;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .service-stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(10, 25, 49, 0.08);
        }

        .service-stat-num {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 3.8rem;
          font-weight: 400;
          color: #0A1931;
          line-height: 1;
          letter-spacing: -0.02em;
        }

        .service-stat-desc {
          font-size: 0.95rem;
          color: #5A6A80;
          line-height: 1.55;
          margin: 20px 0 0;
        }

        /* ── 3. CORE CAPABILITIES (HOMEPAGE SERVICES SHOWCASE DESIGN) ── */
        .minimal-services-list-section {
          width: 100%;
          background: #EAF3FC;
          padding: 72px 0 100px;
          box-sizing: border-box;
        }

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
          max-width: 380px;
          margin: 0 0 8px 0;
          text-align: left;
        }

        .minimal-services-list {
          width: 100%;
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(7, 32, 66, 0.1);
        }

        .minimal-service-row {
          width: 100%;
          min-height: 118px;
          padding: 26px 0;
          box-sizing: border-box;
          display: grid;
          grid-template-columns: 1.3fr 0.7fr auto;
          align-items: center;
          gap: 28px;
          border-bottom: 1px solid rgba(7, 32, 66, 0.1);
          transition: background-color 0.25s ease;
        }

        .service-row-title-col {
          display: flex;
          flex-direction: column;
          gap: 8px;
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

        .service-row-desc {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14.5px;
          font-weight: 400;
          line-height: 1.55;
          color: #4A6587;
          margin: 0;
          max-width: 640px;
        }

        .service-row-preview-col {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .service-preview-thumb-wrap {
          width: 120px;
          height: 70px;
          border-radius: 12px;
          overflow: hidden;
          opacity: 0;
          transform: scale(0.88) translateY(4px);
          transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
          background: #D6E8FA;
          box-shadow: 0 4px 16px rgba(7, 32, 66, 0.1);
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

        .service-row-action-col {
          display: flex;
          align-items: center;
          justify-content: flex-end;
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
        :global(.service-learn-more-pill:hover) .pill-arrow-icon {
          transform: translate(2px, -2px);
        }

        /* ── 4. OPERATIONAL PROCESS (HOMEPAGE ALTERNATING TIMELINE DESIGN) ── */
        .cardfly-our-process-section {
          width: 100%;
          background: #EAF3FC;
          padding: 96px 0 110px;
          box-sizing: border-box;
        }

        .our-process-header-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
          margin-bottom: 84px;
        }

        .our-process-heading {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(2rem, 3.4vw, 52px);
          font-weight: 400;
          line-height: 1.02;
          letter-spacing: -0.6px;
          text-transform: uppercase;
          color: #072042;
          margin: 0;
        }

        .our-process-subtext {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 16px;
          font-weight: 400;
          line-height: 23.2px;
          color: #264870;
          text-align: right;
          max-width: 320px;
          margin: 0 0 4px 0;
        }

        .our-process-timeline {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 70px;
        }

        .timeline-center-line {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 1px;
          background: rgba(7, 32, 66, 0.16);
          z-index: 1;
        }

        .timeline-step-row {
          position: relative;
          z-index: 2;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 138px 1fr;
          align-items: center;
        }

        .timeline-col {
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .timeline-col-center {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .timeline-number-badge {
          width: 32px;
          height: 32px;
          border-radius: 9999px;
          background: #072042;
          color: #FFFFFF;
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 0 6px #EAF3FC;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s ease, box-shadow 0.3s ease;
        }

        .timeline-step-row:hover .timeline-number-badge {
          transform: scale(1.15);
          background: #0180D4;
          box-shadow: 0 0 0 8px rgba(1, 128, 212, 0.2);
        }

        .process-photo-card {
          width: 100%;
          height: 295px;
          border-radius: 28px;
          overflow: hidden;
          background: #D6E8FA;
          box-shadow: 0 4px 18px rgba(7, 32, 66, 0.05);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
        }

        .process-photo-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(7, 32, 66, 0.1);
        }

        .process-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .process-photo-card:hover .process-photo-img {
          transform: scale(1.04);
        }

        .process-text-block {
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-width: 531px;
        }

        .process-step-title {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: 32px;
          font-weight: 400;
          line-height: 33.28px;
          letter-spacing: -0.8px;
          text-transform: uppercase;
          color: #072042;
          margin: 0;
        }

        .process-step-desc {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 16px;
          font-weight: 400;
          line-height: 23.2px;
          color: #264870;
          margin: 0;
        }

        /* ── SECTION BADGES & OTHER TITLES ── */
        .service-pill-badge {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #0180D4;
          background: #FFFFFF;
          padding: 5px 14px;
          border-radius: 9999px;
          margin-bottom: 12px;
          box-shadow: 0 2px 8px rgba(1, 128, 212, 0.08);
        }

        .faqs-header,
        .related-services-header {
          text-align: center;
          max-width: 820px;
          margin: 0 auto 40px;
        }

        .faqs-main-title,
        .related-services-title {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(2rem, 3.4vw, 52px);
          font-weight: 400;
          line-height: 1.02;
          letter-spacing: -0.6px;
          text-transform: uppercase;
          color: #072042;
          margin: 0;
        }

        /* ── 7. SERVICE-SPECIFIC FAQS ── */
        .service-faqs-section {
          padding: 64px 0;
          background: #EAF3FC;
        }

        .faqs-list-wrapper {
          display: flex;
          flex-direction: column;
          gap: 14px;
          max-width: 980px;
          margin: 0 auto;
        }

        .faq-row-item {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 26px 30px;
          box-shadow: 0 4px 20px rgba(10, 25, 49, 0.04);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .faq-row-item:hover,
        .faq-row-item.row-active {
          box-shadow: 0 8px 30px rgba(1, 128, 212, 0.1);
        }

        .faq-question-col {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .faq-num-badge {
          width: 32px;
          height: 32px;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.88rem;
          font-weight: 700;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .badge-blue {
          background: #0180D4;
          color: #FFFFFF;
        }

        .badge-grey {
          background: #EAF3FC;
          color: #5A6A80;
        }

        .faq-question-text {
          font-size: 1.08rem;
          font-weight: 600;
          color: #0A1931;
          margin: 0;
          letter-spacing: -0.01em;
        }

        .faq-answer-col {
          margin-top: 14px;
          padding-left: 48px;
        }

        .faq-answer-text {
          font-size: 0.95rem;
          color: #5A6A80;
          line-height: 1.6;
          margin: 0;
        }

        /* ── 8. RELATED SERVICES ── */
        .related-services-section {
          padding: 56px 0 80px;
          background: #EAF3FC;
        }

        .related-services-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .related-service-card {
          background: #FFFFFF;
          border-radius: 22px;
          overflow: hidden;
          text-decoration: none;
          box-shadow: 0 4px 20px rgba(10, 25, 49, 0.05);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          display: flex;
          flex-direction: column;
        }

        .related-service-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 32px rgba(10, 25, 49, 0.09);
        }

        .related-service-img-wrap {
          width: 100%;
          height: 240px;
          overflow: hidden;
          background: #000;
        }

        .related-service-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }

        .related-service-card:hover .related-service-img {
          transform: scale(1.03);
        }

        .related-service-info-row {
          padding: 22px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #FFFFFF;
        }

        .related-service-name {
          font-size: 1.18rem;
          font-weight: 600;
          color: #0A1931;
          margin: 0;
        }

        .related-service-arrow {
          color: #0180D4;
          transition: transform 0.2s ease;
        }

        .related-service-card:hover .related-service-arrow {
          transform: translateX(4px);
        }

        /* ── RESPONSIVE DESIGN ── */
        @media (max-width: 1024px) {
          .service-stat-cards-grid {
            grid-template-columns: 1fr;
          }
          .our-process-header-row {
            margin-bottom: 64px;
          }
          .timeline-step-row {
            grid-template-columns: 1fr 72px 1fr;
          }
          .process-photo-card {
            height: 250px;
          }
        }

        @media (max-width: 960px) {
          .minimal-services-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 18px;
            margin-bottom: 40px;
          }

          .minimal-services-subtitle {
            max-width: 100%;
          }

          .minimal-service-row {
            grid-template-columns: 1fr auto;
            min-height: 96px;
          }

          .service-row-preview-col {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .magic-service-hero-stage {
            padding: 12px 16px 4px;
          }
          .magic-service-hero-card {
            height: auto;
            min-height: 480px;
          }
          .magic-service-hero-container {
            padding: 0 24px 28px;
          }
          .magic-service-hero-bottom-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }

          .minimal-services-title,
          .our-process-heading,
          .faqs-main-title,
          .related-services-title {
            font-size: 2.15rem !important;
            letter-spacing: -0.5px !important;
            line-height: 1.04 !important;
          }

          .our-process-header-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
            margin-bottom: 48px;
          }

          .our-process-subtext {
            text-align: left;
            max-width: 100%;
          }

          .timeline-center-line {
            display: none;
          }

          .our-process-timeline {
            gap: 48px;
          }

          .timeline-step-row {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .timeline-col-center {
            justify-content: flex-start;
            order: 1 !important;
          }

          .timeline-col-text {
            order: 2 !important;
          }

          .timeline-col-photo {
            order: 3 !important;
          }

          .process-photo-card {
            height: 240px;
            border-radius: 22px;
          }

          .related-services-grid {
            grid-template-columns: 1fr;
          }
          .faq-answer-col {
            padding-left: 0;
          }
        }

        @media (max-width: 600px) {
          .minimal-services-list-section {
            padding: 48px 0 72px;
          }

          .minimal-service-row {
            grid-template-columns: 1fr auto !important;
            align-items: center !important;
            gap: 16px !important;
            padding: 18px 0 !important;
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
    </div>
  )
}
