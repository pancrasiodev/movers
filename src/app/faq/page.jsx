'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  HelpCircle,
  Plus,
  Minus,
  Mail,
  Phone,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  MessageSquare,
} from 'lucide-react'
import PreFooterSection from '../../components/home/PreFooterSection'

const faqData = [
  {
    id: 1,
    category: 'Home & Office Moving',
    question: 'How far in advance should I book my move with Magic Movers?',
    answer:
      'We recommend scheduling your relocation 3 to 7 days in advance for residential homes and 2 to 3 weeks for large corporate office relocations. However, we also accommodate priority same-day and emergency moves subject to crew and truck availability across Nairobi and nationwide.',
  },
  {
    id: 2,
    category: 'Packing & Protection',
    question: 'Do you provide all packing materials, crates, and protective wrapping?',
    answer:
      'Yes. Magic Movers delivers complete white-glove packing. Our crew brings heavy-duty double-wall cartons, custom wooden crates for curved OLED TVs and delicate artwork, padded quilted blankets, shrink wrap, bubble wrap, mattress protective covers, and color-coded labels for each room or office workstation.',
  },
  {
    id: 3,
    category: 'Transit & Insurance',
    question: 'Are my household items and equipment insured during transport?',
    answer:
      'Absolutely. Every relocation with Magic Movers is fully protected under our comprehensive Goods-in-Transit (GIT) insurance policy. In the rare event of transit damage or loss, our dedicated claims liaison team guarantees prompt, transparent settlement.',
  },
  {
    id: 4,
    category: 'Pricing & Quotes',
    question: 'How are moving costs calculated, and are there any hidden fees?',
    answer:
      'Our pricing is 100% transparent with zero surprises. Moving costs within Nairobi are calculated at our standard rate of KES 1,500 per CBM (cubic metre). This includes our certified full-time crew, dedicated closed container truck, heavy-duty quilted moving blankets, furniture disassembly and reassembly, and complete room-by-room setup with zero stairs surcharges.',
  },
  {
    id: 5,
    category: 'Home & Office Moving',
    question: 'Can your team disassemble and reassemble modular furniture and workstations?',
    answer:
      'Yes. Our moving specialists are trained at the Magic Moving Academy and equipped with professional power tools to expertly disassemble beds, wardrobes, executive desks, and modular cubicle partitions, then reassemble and position them to your exact floorplan at your new destination.',
  },
  {
    id: 6,
    category: 'Transit & Insurance',
    question: 'Do you handle inter-county moves outside Nairobi across Kenya?',
    answer:
      'Yes. We operate a modern, company-owned highway fleet covering all 47 counties in Kenya — including Mombasa, Kisumu, Nakuru, Eldoret, Nanyuki, Diani, and Kisii. Every truck is GPS-tracked, allowing you to follow your relocation live on the road.',
  },
  {
    id: 7,
    category: 'Storage & Warehousing',
    question: 'What secure storage options do you offer if my new premise is not ready?',
    answer:
      'We operate 24/7 guarded, climate-controlled warehouse facilities in Nairobi. We offer short-term and long-term palletized storage with round-the-clock CCTV surveillance, fire suppression, goods insurance, and flexible monthly rates.',
  },
  {
    id: 8,
    category: 'Packing & Protection',
    question: 'How do you protect fragile items such as chandeliers, pianos, and artwork?',
    answer:
      'Delicate valuables undergo our specialized crating protocol: custom timber crating lined with high-density foam padding, corner edge protectors, and tamper-evident security tape. High-value antiques and upright/grand pianos are handled with dedicated hoisting and piano skid equipment.',
  },
]

const categories = [
  'All Questions',
  'Home & Office Moving',
  'Packing & Protection',
  'Pricing & Quotes',
  'Transit & Insurance',
  'Storage & Warehousing',
]

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('All Questions')
  const [searchQuery, setSearchQuery] = useState('')
  const [openIds, setOpenIds] = useState([1]) // First FAQ open by default

  const toggleAccordion = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const filteredFaqs = faqData.filter((faq) => {
    const matchesCategory =
      activeCategory === 'All Questions' || faq.category === activeCategory
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  }

  return (
    <div className="faq-page-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* ── 1. Magic Moving Header Section on Sky-Blue Canvas ── */}
      <section className="faq-hero-section">
        <div className="faq-hero-container">
          <div className="magic-pill">
            <span className="pill-dot">+</span>
            <span className="pill-text">Have Questions?</span>
          </div>

          <h1 className="faq-hero-title">
            Frequently Asked Questions
          </h1>

          <p className="faq-hero-subtitle">
            Clear, honest answers about our residential house moving, corporate relocations, white-glove packing standards, transit insurance, and secure storage across Kenya.
          </p>
        </div>
      </section>

      {/* ── 2. Search & Category Filters ── */}
      <section className="faq-controls-section">
        <div className="faq-controls-container">
          <div className="faq-search-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search questions by keyword (e.g. pricing, packing, insurance, storage)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="faq-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="faq-clear-btn"
                onClick={() => setSearchQuery('')}
              >
                Clear
              </button>
            )}
          </div>

          <div className="faq-categories-row">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`faq-cat-pill ${activeCategory === c ? 'active' : ''}`}
                onClick={() => setActiveCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Accordion List (Elevated White Cards on #EAF3FC) ── */}
      <section className="faq-list-section">
        <div className="faq-list-container">
          <div className="faq-accordion-stack">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openIds.includes(faq.id)
              const formattedNumber = String(index + 1).padStart(2, '0')

              return (
                <div
                  key={faq.id}
                  className={`faq-item-card ${isOpen ? 'is-open' : ''}`}
                  onClick={() => toggleAccordion(faq.id)}
                >
                  <div className="faq-header-row">
                    <div className="faq-number-title">
                      <span className="faq-num">{formattedNumber}.</span>
                      <h3 className="faq-q-text">{faq.question}</h3>
                    </div>

                    <div className="faq-toggle-circle">
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </div>
                  </div>

                  {isOpen && (
                    <div className="faq-answer-row">
                      <div className="faq-num-spacer" />
                      <p className="faq-ans-text">{faq.answer}</p>
                    </div>
                  )}
                </div>
              )
            })}

            {filteredFaqs.length === 0 && (
              <div className="faq-empty-state">
                <HelpCircle size={44} color="#0180D4" />
                <h4>No matching questions found</h4>
                <p>Try searching with another keyword or pick an category above.</p>
                <button
                  type="button"
                  className="btn-reset-search"
                  onClick={() => {
                    setSearchQuery('')
                    setActiveCategory('All Questions')
                  }}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 4. Dedicated Support Callout Card ── */}
      <section className="faq-support-section">
        <div className="support-container">
          <div className="support-card">
            <div className="support-info">
              <span className="supp-badge">DEDICATED MOVING SUPPORT</span>
              <h3 className="supp-title">Have a specific moving question or custom inventory?</h3>
              <p className="supp-desc">
                Our relocation consultants and site surveyors are ready to assist with custom room inventories, corporate move tenders, and nationwide highway schedules.
              </p>
            </div>

            <div className="support-action-buttons">
              <Link href="/contact/" className="btn-contact-ops">
                <Mail size={16} />
                <span>Contact Moving Team</span>
              </Link>
              <Link href="/quote" className="btn-open-quote">
                <CheckCircle2 size={16} />
                <span>Get Free Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. PreFooter ── */}
      <PreFooterSection />

      <style jsx>{`
        .faq-page-wrapper {
          width: 100%;
          background: #EAF3FC;
          color: #0D1117;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          overflow-x: hidden;
          padding-top: 130px;
        }

        /* ── 1. Hero Header on #EAF3FC ── */
        .faq-hero-section {
          width: 100%;
          padding: 30px 24px 20px;
          box-sizing: border-box;
          text-align: center;
        }

        .faq-hero-container {
          max-width: 880px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .magic-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          color: #4B5563;
          margin-bottom: 20px;
          letter-spacing: 0.02em;
        }

        .pill-dot {
          color: #0180D4;
          font-weight: 600;
        }

        .faq-hero-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(38px, 5.2vw, 64px);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: #0D1117;
          margin: 0 0 18px;
        }

        .faq-hero-subtitle {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(15px, 1.15vw, 17px);
          line-height: 1.6;
          color: #4B5563;
          margin: 0;
          max-width: 720px;
        }

        /* ── 2. Search & Controls ── */
        .faq-controls-section {
          width: 100%;
          max-width: 980px;
          margin: 40px auto 0;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .faq-controls-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .faq-search-box {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #FFFFFF;
          border: 1px solid rgba(1, 128, 212, 0.16);
          border-radius: 9999px;
          padding: 14px 22px;
          box-shadow: 0 4px 16px rgba(1, 128, 212, 0.04);
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .faq-search-box:focus-within {
          border-color: #0180D4;
          box-shadow: 0 0 0 3px rgba(1, 128, 212, 0.14);
        }

        :global(.faq-search-box .search-icon) {
          color: #0180D4;
          flex-shrink: 0;
        }

        .faq-search-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          color: #0D1117;
        }

        .faq-search-input::placeholder {
          color: #94A3B8;
        }

        .faq-clear-btn {
          background: transparent;
          border: none;
          color: #64748B;
          font-size: 13px;
          cursor: pointer;
          padding: 4px 8px;
        }

        .faq-categories-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .faq-cat-pill {
          background: #FFFFFF;
          border: 1px solid rgba(1, 128, 212, 0.14);
          color: #4B5563;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          padding: 8px 18px;
          border-radius: 9999px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(1, 128, 212, 0.03);
        }

        .faq-cat-pill:hover {
          background: #F0F7FD;
          color: #0180D4;
          border-color: rgba(1, 128, 212, 0.3);
        }

        .faq-cat-pill.active {
          background: #0180D4;
          color: #FFFFFF;
          border-color: #0180D4;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.25);
        }

        /* ── 3. Accordions ── */
        .faq-list-section {
          width: 100%;
          max-width: 980px;
          margin: 36px auto 0;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .faq-list-container {
          width: 100%;
        }

        .faq-accordion-stack {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .faq-item-card {
          background: #FFFFFF;
          border: 1px solid rgba(1, 128, 212, 0.14);
          border-radius: 20px;
          padding: 24px 28px;
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: 0 4px 16px rgba(1, 128, 212, 0.04);
        }

        .faq-item-card:hover {
          border-color: rgba(1, 128, 212, 0.28);
          box-shadow: 0 8px 24px rgba(1, 128, 212, 0.07);
          transform: translateY(-1px);
        }

        .faq-item-card.is-open {
          border-color: rgba(1, 128, 212, 0.36);
          box-shadow: 0 8px 28px rgba(1, 128, 212, 0.08);
        }

        .faq-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .faq-number-title {
          display: flex;
          align-items: baseline;
          gap: 12px;
          flex: 1;
        }

        .faq-num {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 24px;
          font-weight: 400;
          color: #0180D4;
          line-height: 1;
          flex-shrink: 0;
        }

        .faq-q-text {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 16.5px;
          font-weight: 600;
          color: #0D1117;
          margin: 0;
          line-height: 1.4;
          letter-spacing: -0.01em;
        }

        .faq-toggle-circle {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #F0F7FD;
          border: 1px solid rgba(1, 128, 212, 0.16);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0180D4;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .faq-item-card.is-open .faq-toggle-circle {
          background: #0180D4;
          color: #FFFFFF;
          border-color: #0180D4;
        }

        .faq-answer-row {
          margin-top: 14px;
          display: flex;
          gap: 12px;
        }

        .faq-num-spacer {
          width: 24px;
          flex-shrink: 0;
        }

        .faq-ans-text {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 15px;
          line-height: 1.68;
          color: #4B5563;
          margin: 0;
        }

        .faq-empty-state {
          text-align: center;
          padding: 60px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          color: #64748B;
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid rgba(1, 128, 212, 0.14);
        }

        .faq-empty-state h4 {
          margin: 0;
          color: #0D1117;
          font-size: 18px;
        }

        .faq-empty-state p {
          margin: 0;
          font-size: 14px;
        }

        .btn-reset-search {
          background: #0180D4;
          color: #FFFFFF;
          border: none;
          border-radius: 9999px;
          padding: 8px 18px;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 8px;
        }

        /* ── 4. Support Callout Card ── */
        .faq-support-section {
          width: 100%;
          max-width: 980px;
          margin: 64px auto 80px;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .support-card {
          background: #FFFFFF;
          border: 1px solid rgba(1, 128, 212, 0.14);
          border-radius: 24px;
          padding: 38px 44px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
          box-shadow: 0 8px 30px rgba(1, 128, 212, 0.06);
        }

        .supp-badge {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #0180D4;
          margin-bottom: 8px;
        }

        .supp-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(24px, 2.4vw, 32px);
          font-weight: 400;
          color: #0D1117;
          margin: 0 0 10px;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }

        .supp-desc {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 14.5px;
          line-height: 1.6;
          color: #4B5563;
          margin: 0;
          max-width: 520px;
        }

        .support-action-buttons {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .btn-contact-ops {
          background: #FFFFFF;
          color: #0180D4;
          border: 1.5px solid rgba(1, 128, 212, 0.3);
          border-radius: 9999px;
          padding: 12px 22px;
          font-size: 14px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .btn-contact-ops:hover {
          background: #F0F7FD;
          border-color: #0180D4;
          transform: translateY(-1px);
        }

        .btn-open-quote {
          background: #0180D4;
          color: #FFFFFF;
          border: 1.5px solid #0180D4;
          border-radius: 9999px;
          padding: 12px 22px;
          font-size: 14px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.25);
          transition: all 0.2s ease;
        }

        .btn-open-quote:hover {
          background: #026bb3;
          border-color: #026bb3;
          transform: translateY(-1px);
        }

        @media (max-width: 800px) {
          .faq-page-wrapper {
            padding-top: 110px;
          }
          .support-card {
            flex-direction: column;
            align-items: flex-start;
            padding: 28px 24px;
          }
          .faq-item-card {
            padding: 20px 20px;
          }
        }
      `}</style>
    </div>
  )
}
