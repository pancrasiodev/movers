'use client'
import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  Award,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Phone,
} from 'lucide-react'
import PreFooterSection from '../../components/home/PreFooterSection'

const curriculumPillars = [
  {
    number: '01',
    title: 'WHITE-GLOVE FURNITURE & ITEM PROTECTION',
    subtitle: 'Triple-Layer Protection Protocol',
    desc: 'Craftsmen are rigorously trained to wrap solid hardwood dining suites, delicate glass tables, curved lounge chairs, African canvas artwork, and executive electronics. Each piece receives multi-layer quilted moving blankets, heavy-duty tension strapping, and dedicated room-by-room inventory indexing for zero scratches and seamless offloading across Kenya.',
    highlight: 'Zero-scratch guarantee & itemized room inventory',
    image: '/images/crew-sofa-carry.webp',
    imageAlt: 'Two Magic Movers crew members safely lifting and positioning a sofa',
  },
  {
    number: '02',
    title: 'JOINERY & ARCHITECTURAL DISASSEMBLY',
    subtitle: 'Precision Carpentry Mastery',
    desc: 'From custom modular wardrobes, executive office workstations, and mahogany king beds to boardroom conference tables, recruits learn systematic hardware mapping, labeled indexing, and flawless reassembly without a missing bolt.',
    highlight: 'Hardware magnetic tracking & calibrated power tools',
    image: '/images/crew-carpentry-tools.webp',
    imageAlt: 'Joinery and architectural furniture disassembly workshop',
  },
  {
    number: '03',
    title: 'HIGH-RISE & HEAVY LIFTING ERGONOMICS',
    subtitle: 'Kinematic Safety & Building Protection',
    desc: 'Safe transit through multi-storey gated communities, apartment elevator bays, and narrow residential stairwells across Nairobi and Mombasa. Specialists practice rotational maneuvering for 300kg fireproof safes and sectional sofas while deploying floor-shield neoprene runners.',
    highlight: 'Neoprene door jamb & floor protection runners',
    image: '/images/crew-truck-loading.webp',
    imageAlt: 'High rise and heavy lifting ergonomics training drills',
  },
  {
    number: '04',
    title: 'DISCRETION, ETIQUETTE & DIPLOMATIC PROTOCOL',
    subtitle: 'Trust, Privacy & Quiet Presence',
    desc: 'Moving is an intimate event. All specialists undergo rigorous background vetting, non-disclosure protocols, and quiet neighborhood discipline. Our vetted crews respect the privacy of family homes, diplomatic residences, and corporate boardrooms.',
    highlight: '100% vetted, uniform-disciplined full-time crew',
    image: '/images/service-office-relocation.webp',
    imageAlt: 'Academy masterclass on discretion, etiquette, and client trust',
  },
]

const academyFaqs = [
  {
    id: 1,
    question: 'Why did Magic Movers build its own training academy?',
    answer:
      'Most moving companies in Kenya rely on casual day-laborers picked up from the street on the morning of a move. This leads to broken valuables, scratched walls, and severe trust issues. At Magic Movers, we decided early on that white-glove excellence requires full-time, highly skilled craftsmen who treat moving as a true trade.',
  },
  {
    id: 2,
    question: 'How many hours of training do specialists complete before moving clients?',
    answer:
      'Every specialist must complete a minimum of 120 hours of hands-on simulation training in our Nairobi Sandbox Lab and pass a rigorous 40-point assessment before ever touching a client’s possession. They also shadow senior crew chiefs for 90 days.',
  },
  {
    id: 3,
    question: 'What is the "Sandbox Simulation Lab"?',
    answer:
      'It is our 4,000 sq. ft. purpose-built facility in Nairobi that replicates high-rise penthouses, narrow stairwells, furnished living rooms, and modern corporate offices. Our recruits practice moving complex heavy items around sharp corners and across delicate wooden floors in a controlled environment.',
  },
  {
    id: 4,
    question: 'How often do team members undergo re-certification?',
    answer:
      'All Magic Movers craftsmen undergo mandatory quarterly safety refreshers and an annual master craftsman review covering newly introduced luxury furniture systems, updated packing technologies, and defensive highway driving protocols.',
  },
  {
    id: 5,
    question: 'Can clients request specific master craftsmen for sensitive or VIP relocations?',
    answer:
      'Yes. For high-value residential moves, diplomatic residences, or specialized corporate transitions, our executive survey leads assign certified Level 3 Crew Chiefs and senior packing craftsmen to oversee every aspect of the project.',
  },
]

export default function AcademyPage() {
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [activeFaq, setActiveFaq] = useState(1)
  const [activePillarIdx, setActivePillarIdx] = useState(0)
  const sliderRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  const updateProgress = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current
      const maxScroll = scrollWidth - clientWidth
      if (maxScroll > 0) {
        setScrollProgress((scrollLeft / maxScroll) * 100)
      } else {
        setScrollProgress(0)
      }
    }
  }

  useEffect(() => {
    const el = sliderRef.current
    if (el) {
      el.addEventListener('scroll', updateProgress, { passive: true })
      updateProgress()
      return () => el.removeEventListener('scroll', updateProgress)
    }
  }, [])

  const scrollPillars = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 390
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <div className="academy-page-wrapper">
      {/* ── 1. MAGIC MOVING CINEMATIC HERO STAGE (Matching media_1794688211387_a046b8fc.jpg) ── */}
      <div className="magic-academy-hero-stage">
        <section className="magic-academy-hero-card">
          <div className="magic-academy-hero-bg">
            <img
              src="/images/hero-scenic-magic-lorry.webp"
              alt="Magic Moving Academy - Elevating Expertise"
              className="magic-academy-hero-img"
              onError={(e) => {
                e.currentTarget.src = '/images/hero-magic-fleet-hd.webp'
              }}
            />
            <div className="magic-academy-hero-overlay" aria-hidden="true" />
          </div>

          <div className="magic-academy-hero-container">
            <div className="magic-academy-hero-bottom-row">
              <div className="magic-academy-hero-text-col">
                <h1 className="magic-academy-hero-h1">
                  Certified Professional<br />
                  Movers Kenya
                </h1>
                <p className="magic-academy-hero-desc">
                  At Magic Moving Academy, we train certified professional movers Kenya in white-glove packing, precision carpentry, and safe handling before ever stepping foot into a client&apos;s home or office. As certified professional movers Kenya, we redefine relocation standards with rigorous testing and zero-damage protocols.
                </p>

                <div className="magic-academy-cta-row">
                  <Link href="/quote" className="academy-primary-cta-btn">
                    <span>Book Certified Movers</span>
                    <ArrowUpRight size={17} />
                  </Link>
                  <a href="tel:0728159980" className="academy-phone-cta-btn">
                    <Phone size={15} />
                    <span>Call 0728 159 980</span>
                  </a>
                </div>
              </div>

              {/* Right Col: Back to Service link matching media_1794688211387_a046b8fc.jpg */}
              <div className="magic-academy-hero-action-col">
                <Link href="/services" className="magic-academy-back-link">
                  <span>← Back to Service</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── 2. WHY US / WHY MAGIC MOVERS ACADEMY (MATCHING media_1794687515191_5e53596b.png) ── */}
      <section className="academy-why-us-section">
        <div className="academy-why-us-container">
          <div className="why-us-cards-grid">
            {/* Card 1: 15+ */}
            <div className="why-us-stat-card">
              <span className="why-us-stat-num">15+</span>
              <p className="why-us-stat-desc">
                Service Areas: Reliable moving support across neighborhoods and nearby cities.
              </p>
            </div>

            {/* Card 2: 100% */}
            <div className="why-us-stat-card">
              <span className="why-us-stat-num">100%</span>
              <p className="why-us-stat-desc">
                Skilled Movers. Expert movers trained in safe packing and transport.
              </p>
            </div>

            {/* Card 3: 24/7 */}
            <div className="why-us-stat-card">
              <span className="why-us-stat-num">24/7</span>
              <p className="why-us-stat-desc">
                Customer Support. Fast help and booking assistance whenever needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. THE CURRICULUM: FOUR PILLARS OF WHITE-GLOVE MASTERY (MATCHING media_1794687379937_cefb051e.png) ── */}
      <section className="academy-curriculum-list-section" id="curriculum">
        <div className="curriculum-list-container">
          {/* Header Row: Four Pillars on Left, Description & CTA on Right */}
          <div className="curriculum-header-row">
            <div className="curriculum-title-col">
              <span className="curriculum-eyebrow-pill">OPERATIONAL STANDARD</span>
              <h2 className="curriculum-main-title">
                How Certified Professional<br />
                Movers in Kenya Excel
              </h2>
            </div>
            <div className="curriculum-desc-col">
              <p className="curriculum-header-desc">
                Every graduate of the Magic Moving Academy is certified across our comprehensive four-part operational standard.
              </p>
              <Link href="/quote" className="curriculum-book-cta">
                <span>Book Certified Movers</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* Divided Horizontal List Rows */}
          <div className="curriculum-rows-wrapper">
            {curriculumPillars.map((pillar, idx) => {
              const isActive = activePillarIdx === idx
              return (
                <div
                  key={pillar.number}
                  className={`curriculum-row-item ${isActive ? 'row-active' : ''}`}
                  onMouseEnter={() => setActivePillarIdx(idx)}
                  onClick={() => setActivePillarIdx(idx)}
                >
                  <div className="row-main-bar">
                    {/* Left: Number + Bold All-Caps Title */}
                    <div className="row-title-col">
                      <span className="row-pillar-num">{pillar.number}</span>
                      <h3 className="row-title-text">{pillar.title}</h3>
                    </div>

                    {/* Center: Image Thumbnail (visible on active/hovered row, exactly like media_1794687379937_cefb051e.png) */}
                    <div className={`row-thumb-col ${isActive ? 'thumb-visible' : ''}`}>
                      <img
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        className="row-thumb-img"
                        loading="lazy"
                      />
                    </div>

                    {/* Right: Learn more button */}
                    <div className="row-action-col">
                      <Link href="/quote" className="row-learn-more-btn">
                        <span>Learn more</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>

                  {/* Expanded description on active: Subtitle tag (Image 2) + Paragraph + Highlight Pill (Image 3) */}
                  {isActive && (
                    <div className="row-drawer-content">
                      <span className="drawer-subtitle">{pillar.subtitle}</span>
                      <p className="drawer-text">{pillar.desc}</p>
                      <div className="drawer-badge">
                        <CheckCircle2 size={16} color="#0180D4" />
                        <span>{pillar.highlight}</span>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 7. FREQUENTLY ASKED QUESTIONS (EXACT HOMEPAGE FAQ STYLE) ── */}
      <section className="faqs-fullwidth-section" id="faqs">
        <div className="faqs-container">
          {/* ── Section Header ── */}
          <div className="faqs-header">
            <span className="faqs-pill-badge">FAQs</span>
            <h2 className="faqs-main-title">
              Questions?<br />
              Glad you asked
            </h2>
          </div>

          {/* ── Numbered FAQ Rows ── */}
          <div className="faqs-list-wrapper">
            {academyFaqs.map((faq) => {
              const isActive = activeFaq === faq.id
              return (
                <div
                  key={faq.id}
                  className={`faq-row-item ${isActive ? 'row-active' : ''}`}
                  onMouseEnter={() => setActiveFaq(faq.id)}
                >
                  {/* Left Side: Number Badge + Question */}
                  <div className="faq-question-col">
                    <span className={`faq-num-badge ${isActive ? 'badge-blue' : 'badge-grey'}`}>
                      {faq.id}
                    </span>
                    <h3 className="faq-question-text">{faq.question}</h3>
                  </div>

                  {/* Right Side: Answer */}
                  <div className="faq-answer-col">
                    <p className="faq-answer-text">{faq.answer}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 8. SIGNATURE PRE-FOOTER CTA (MATCHING HOMEPAGE) ── */}
      <PreFooterSection />

      {/* ── STYLED-JSX (Exact Match to Magic Movers / Drivelodge Brand Vibe) ── */}
      <style jsx>{`
        .academy-page-wrapper {
          background-color: #EAF3FC;
          color: #FFFFFF;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* ── MAGIC MOVING HERO STAGE (Matching media_1794688791551_e2ecb441.jpg) ── */
        .magic-academy-hero-stage {
          width: 100%;
          padding: 12px 16px 20px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          background: #EAF3FC;
        }

        .magic-academy-hero-card {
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

        .magic-academy-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border-radius: 28px;
          overflow: hidden;
          z-index: 1;
        }

        .magic-academy-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 30%;
          display: block;
        }

        .magic-academy-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.1) 0%,
            rgba(0, 0, 0, 0.42) 45%,
            rgba(0, 0, 0, 0.88) 100%
          );
        }

        .magic-academy-hero-container {
          position: relative;
          z-index: 2;
          width: 100%;
          padding: 0 48px 48px;
          box-sizing: border-box;
        }

        .magic-academy-hero-bottom-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
        }

        .magic-academy-hero-text-col {
          max-width: 680px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .magic-academy-hero-h1 {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(3.2rem, 5.2vw, 4.8rem);
          font-weight: 400;
          color: #FFFFFF;
          line-height: 1.05;
          letter-spacing: -0.015em;
          margin: 0;
        }

        .magic-academy-hero-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 15.5px;
          font-weight: 400;
          line-height: 24px;
          color: rgba(255, 255, 255, 0.94);
          margin: 0;
          max-width: 580px;
          letter-spacing: 0;
        }

        .magic-academy-cta-row {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 4px;
        }

        .academy-primary-cta-btn {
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

        .academy-primary-cta-btn:hover {
          background: #026bb3;
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(1, 128, 212, 0.45);
        }

        .academy-phone-cta-btn {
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

        .academy-phone-cta-btn:hover {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.45);
          transform: translateY(-1px);
        }

        .magic-academy-hero-action-col {
          flex-shrink: 0;
          display: flex;
          align-items: flex-end;
          padding-bottom: 4px;
        }

        :global(.magic-academy-back-link),
        .magic-academy-back-link {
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

        :global(.magic-academy-back-link:hover),
        .magic-academy-back-link:hover {
          color: #FFFFFF !important;
          transform: translateX(-4px);
        }

        @media (max-width: 1024px) {
          .magic-academy-hero-stage {
            padding: 12px 16px 16px;
          }
          .magic-academy-hero-card {
            height: 460px;
            min-height: 420px;
            border-radius: 24px;
          }
          .magic-academy-hero-bg {
            border-radius: 24px;
          }
          .magic-academy-hero-container {
            padding: 0 28px 36px;
          }
          .magic-academy-hero-bottom-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }
        }

        @media (max-width: 640px) {
          .magic-academy-hero-stage {
            padding: 8px 8px 12px;
          }
          .magic-academy-hero-card {
            height: 420px;
            min-height: 380px;
            border-radius: 20px;
          }
          .magic-academy-hero-bg {
            border-radius: 20px;
          }
          .magic-academy-hero-container {
            padding: 0 20px 24px;
          }
          .magic-academy-hero-h1 {
            font-size: 2.5rem;
          }
        }


        /* ── 2. WHY US SECTION (EXACT MATCH TO media_1794687515191_5e53596b.png) ── */
        .academy-why-us-section {
          width: 100%;
          background: #EAF3FC;
          padding: 24px 24px 60px;
          box-sizing: border-box;
        }

        .academy-why-us-container {
          max-width: 1320px;
          margin: 0 auto;
        }

        .why-us-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .why-us-stat-card {
          background: #FFFFFF;
          border-radius: 20px;
          border: none;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
          padding: 44px 36px;
          display: flex;
          flex-direction: column;
          gap: 22px;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .why-us-stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.06);
        }

        .why-us-stat-num {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(48px, 4.4vw, 56px);
          font-weight: 400;
          color: #111827;
          line-height: 1;
          letter-spacing: -0.02em;
        }

        .why-us-stat-desc {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14.5px;
          line-height: 1.55;
          color: #4B5563;
          margin: 0;
          font-weight: 400;
        }

        @media (max-width: 900px) {
          .why-us-cards-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .why-us-stat-card {
            padding: 32px 26px;
          }
        }

        /* ── 3. FOUR PILLARS OF WHITE-GLOVE MASTERY (EXACT MATCH TO media_1794687379937_cefb051e.png) ── */
        .academy-curriculum-list-section {
          width: 100%;
          background: #EAF3FC;
          padding: 20px 24px 90px;
          box-sizing: border-box;
          color: #0A1931;
        }

        .curriculum-list-container {
          max-width: 1320px;
          margin: 0 auto;
        }

        /* Top Header Row */
        .curriculum-header-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 36px;
          padding-bottom: 36px;
          border-bottom: 1px solid rgba(10, 25, 49, 0.12);
        }

        .curriculum-title-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .curriculum-eyebrow-pill {
          display: inline-flex;
          align-items: center;
          background: #FFFFFF;
          color: #0180D4;
          font-family: 'Host Grotesk', -apple-system, sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 9999px;
          width: fit-content;
          box-shadow: 0 2px 6px rgba(10, 25, 49, 0.04);
        }

        .curriculum-main-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.8rem, 4.8vw, 4.4rem);
          font-weight: 400;
          color: #0A1931;
          letter-spacing: -0.02em;
          line-height: 1.05;
          margin: 0;
        }

        .curriculum-desc-col {
          max-width: 480px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding-top: 24px;
        }

        .curriculum-header-desc {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 16px;
          line-height: 1.6;
          color: #4B5563;
          margin: 0;
        }

        .curriculum-book-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0180D4;
          color: #FFFFFF !important;
          font-family: 'Host Grotesk', sans-serif;
          font-size: 14.5px;
          font-weight: 600;
          padding: 12px 24px;
          border-radius: 9999px;
          text-decoration: none !important;
          width: fit-content;
          box-shadow: 0 4px 16px rgba(1, 128, 212, 0.32);
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .curriculum-book-cta:hover {
          background: #0066B8;
          transform: translateY(-2px);
        }

        /* Divided Horizontal List Rows */
        .curriculum-rows-wrapper {
          display: flex;
          flex-direction: column;
        }

        .curriculum-row-item {
          border-bottom: 1px solid rgba(10, 25, 49, 0.12);
          padding: 26px 0;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .row-main-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .row-title-col {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .row-pillar-num {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 22px;
          font-style: italic;
          color: #0180D4;
          opacity: 0.85;
        }

        .row-title-text {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: clamp(1.15rem, 1.7vw, 1.55rem);
          font-weight: 800;
          color: #0A1931;
          letter-spacing: -0.02em;
          text-transform: uppercase;
          margin: 0;
          transition: color 0.2s ease;
        }

        .curriculum-row-item:hover .row-title-text,
        .row-active .row-title-text {
          color: #0180D4;
        }

        /* Center thumbnail: smooth rounded frame matching screenshot */
        .row-thumb-col {
          flex-shrink: 0;
          opacity: 0;
          transform: scale(0.92);
          transition: opacity 0.25s ease, transform 0.25s ease;
          pointer-events: none;
        }

        .row-thumb-col.thumb-visible {
          opacity: 1;
          transform: scale(1);
        }

        .row-thumb-img {
          width: 140px;
          height: 80px;
          object-fit: cover;
          border-radius: 12px;
          display: block;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
        }

        /* Right Pill Button */
        .row-action-col {
          flex-shrink: 0;
        }

        .row-learn-more-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FFFFFF;
          color: #0A1931;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14px;
          font-weight: 600;
          padding: 10px 22px;
          border-radius: 9999px;
          text-decoration: none;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          transition: all 0.2s ease;
        }

        .row-learn-more-btn:hover {
          background: #0180D4;
          color: #FFFFFF;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.35);
          transform: translateY(-1px);
        }

        /* Expanded drawer */
        .row-drawer-content {
          padding-top: 16px;
          padding-left: 36px;
          max-width: 820px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          animation: fadeIn 0.25s ease forwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* EXACT MATCH TO Image 2: Bold Blue Uppercase Protocol Header */
        .drawer-subtitle {
          font-family: 'Host Grotesk', -apple-system, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          color: #0180D4;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-top: 4px;
        }

        .drawer-text {
          font-family: 'Host Grotesk', -apple-system, sans-serif;
          font-size: 15px;
          line-height: 1.62;
          color: #334155;
          margin: 0;
        }

        /* EXACT MATCH TO Image 3: White Rounded Pill with Blue Checkmark */
        .drawer-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FFFFFF;
          border-radius: 9999px;
          padding: 8px 18px;
          font-family: 'Host Grotesk', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          color: #0A1931;
          width: fit-content;
          box-shadow: 0 2px 8px rgba(10, 25, 49, 0.05);
          margin-top: 2px;
        }

        @media (max-width: 768px) {
          .curriculum-header-row {
            flex-direction: column;
            gap: 14px;
          }
          .row-main-bar {
            flex-wrap: wrap;
            gap: 14px;
          }
          .row-thumb-col {
            order: 3;
            width: 100%;
          }
          .row-thumb-img {
            width: 100%;
            height: 140px;
          }
        }

        .standards-eyebrow {
          font-size: 13px;
          font-weight: 700;
          color: #0180D4;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 6px;
          display: block;
        }

        .academy-phone-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 600;
          padding: 12px 22px;
          border-radius: 9999px;
          text-decoration: none;
          backdrop-filter: blur(8px);
          transition: all 0.2s ease;
        }

        .academy-phone-btn:hover {
          background: rgba(255, 255, 255, 0.16);
          border-color: #FFFFFF;
        }

        /* ── FAQS SECTION (OUR NEW COLOR FEEL: #EAF3FC WITH BORDERLESS WHITE CARDS) ── */
        .faqs-fullwidth-section {
          width: 100%;
          background: #EAF3FC;
          padding: 60px 0 110px;
        }

        .faqs-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          width: 100%;
          box-sizing: border-box;
        }

        /* ── Header ── */
        .faqs-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .faqs-pill-badge {
          display: inline-flex;
          align-items: center;
          background: rgba(1, 128, 212, 0.12);
          border: 1px solid rgba(1, 128, 212, 0.22);
          color: #0180D4;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 0.05em;
          padding: 6px 18px;
          border-radius: 9999px;
          margin-bottom: 16px;
          text-transform: uppercase;
        }

        .faqs-main-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.8rem, 4.8vw, 4.2rem);
          font-weight: 400;
          color: #0A1931;
          letter-spacing: -0.02em;
          line-height: 1.05;
          margin: 0;
        }

        /* ── FAQ Rows List: Borderless Elevated White Cards on #EAF3FC ── */
        .faqs-list-wrapper {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-row-item {
          display: grid;
          grid-template-columns: 1.05fr 1.35fr;
          gap: 40px;
          align-items: start;
          padding: 32px 36px;
          background: #FFFFFF;
          border-radius: 20px;
          border: none;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .faq-row-item:hover,
        .faq-row-item.row-active {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(1, 128, 212, 0.08);
        }

        .faq-row-item:last-child {
          border-bottom: none;
        }

        /* Left Column: Number Badge + Question */
        .faq-question-col {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }

        .faq-num-badge {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          flex-shrink: 0;
          transition: all 0.25s ease;
          margin-top: 1px;
        }

        .badge-blue {
          background: #0180D4;
          color: #FFFFFF;
          box-shadow: 0 2px 8px rgba(1, 128, 212, 0.4);
        }

        .badge-grey {
          background: #EAF3FC;
          color: #0180D4;
        }

        .faq-row-item:hover .faq-num-badge {
          background: #0180D4;
          color: #FFFFFF;
        }

        .faq-question-text {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 17px;
          font-weight: 700;
          color: #0A1931;
          letter-spacing: -0.015em;
          line-height: 1.35;
          margin: 0;
        }

        /* Right Column: Answer */
        .faq-answer-col {
          display: flex;
          align-items: flex-start;
        }

        .faq-answer-text {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 14.5px;
          line-height: 1.65;
          color: #4B5563;
          margin: 0;
        }

        @media (max-width: 991px) {
          .faq-row-item {
            grid-template-columns: 1fr;
            gap: 16px;
            padding: 24px 22px;
          }
        }
            padding: 32px 0;
          }
          .faq-answer-col {
            padding-left: 44px;
          }
        }

        /* ── RESPONSIVE BREAKPOINTS ── */
        @media (max-width: 1024px) {
          .academy-hero-header-row {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 28px;
          }
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          .academy-hero-video-card {
            bottom: 16px;
            right: 16px;
            width: calc(100% - 32px);
          }
        }
      `}</style>
    </div>
  )
}
