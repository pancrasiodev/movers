'use client'
import React, { useState } from 'react'

const faqItems = [
  {
    id: 1,
    question: 'How do I get a moving quote?',
    answer:
      'Simply click "Get Free Quote" or message us on WhatsApp with your current location, destination, and property size. We provide a transparent, binding flat-rate quote within minutes.',
  },
  {
    id: 2,
    question: 'Which areas do you serve?',
    answer:
      'We serve all neighborhoods across Nairobi (Karen, Kilimani, Westlands, Lavington, Runda, Kileleshwa, Syokimau, Kiambu Road) as well as inter-county moves to Mombasa, Kisumu, Nakuru, Eldoret, Nanyuki, and cross-border East Africa.',
  },
  {
    id: 3,
    question: 'What factors affect the moving cost?',
    answer:
      'Pricing depends on the volume of household or office items, the distance between locations, floor access, and any specialized crating for pianos, fine art, or safes.',
  },
  {
    id: 4,
    question: 'Are there any hidden charges?',
    answer:
      'Never. What we quote is 100% what you pay. We do not add surprise staircase fees, fuel surcharges, or waiting penalties on moving day.',
  },
  {
    id: 5,
    question: 'Do you provide packing materials?',
    answer:
      'Yes. Every full-service move includes double-walled moving boxes, wardrobe hanging cartons, bubble wrap, stretch film, quilted furniture blankets, and custom wooden crates.',
  },
  {
    id: 6,
    question: 'How early should I book my move?',
    answer:
      'We recommend booking 2 to 3 days in advance to secure your preferred morning or weekend slot, though our rapid-response fleet can also handle urgent next-day moves.',
  },
  {
    id: 7,
    question: 'Can I schedule a same-day move?',
    answer:
      'Yes! Subject to fleet availability, our Nairobi dispatch team accommodates same-day residential and office moves with full packing support.',
  },
  {
    id: 8,
    question: 'Do you help with unpacking and setup?',
    answer:
      'Absolutely. We unpack boxes, place furniture in your designated rooms, reassemble beds and wardrobes, mount TVs, and remove all used packing debris before leaving.',
  },
  {
    id: 9,
    question: 'Are my belongings insured during the move?',
    answer:
      'Yes, 100%. Every relocation is backed by comprehensive Goods-in-Transit insurance from the moment our crew starts packing until final placement at your new address.',
  },
  {
    id: 10,
    question: 'What items can you not move?',
    answer:
      'For safety compliance, we cannot transport hazardous flammables, unsealed gas cylinders, or loose cash/jewelry (which we recommend carrying personally).',
  },
]

export default function FaqSection() {
  const [openIds, setOpenIds] = useState([])

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const leftColumnFaqs = faqItems.filter((_, i) => i % 2 === 0)
  const rightColumnFaqs = faqItems.filter((_, i) => i % 2 === 1)

  return (
    <section className="magic-faq-section" id="faqs">
      <div className="magic-faq-container">
        {/* ── Top Header: "+ FAQ's" Eyebrow + Primary Keyword Heading ── */}
        <div className="magic-faq-header">
          <div className="magic-faq-eyebrow">
            <span className="eyebrow-plus">+</span>
            <span>FAQ&rsquo;s</span>
          </div>
          <h2 className="magic-faq-heading">Frequently Asked Questions for Moving Companies in Nairobi</h2>
        </div>

        {/* ── 2-Column Grid of 10 Rounded Accordion Cards ── */}
        <div className="magic-faq-grid">
          <div className="magic-faq-col">
            {leftColumnFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id)
              return (
                <div
                  key={faq.id}
                  className={`magic-faq-card ${isOpen ? 'is-open' : ''}`}
                  onClick={() => toggleItem(faq.id)}
                >
                  <button
                    type="button"
                    className="magic-faq-question-btn"
                    aria-expanded={isOpen}
                  >
                    <span className="magic-faq-question-text">{faq.question}</span>
                    <span
                      className={`magic-faq-chevron ${isOpen ? 'rotated' : ''}`}
                      aria-hidden="true"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="magic-faq-answer-wrap">
                      <p className="magic-faq-answer-text">{faq.answer}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="magic-faq-col">
            {rightColumnFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id)
              return (
                <div
                  key={faq.id}
                  className={`magic-faq-card ${isOpen ? 'is-open' : ''}`}
                  onClick={() => toggleItem(faq.id)}
                >
                  <button
                    type="button"
                    className="magic-faq-question-btn"
                    aria-expanded={isOpen}
                  >
                    <span className="magic-faq-question-text">{faq.question}</span>
                    <span
                      className={`magic-faq-chevron ${isOpen ? 'rotated' : ''}`}
                      aria-hidden="true"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="magic-faq-answer-wrap">
                      <p className="magic-faq-answer-text">{faq.answer}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .magic-faq-section {
          width: 100%;
          background: #EAF3FC;
          padding: 96px 24px 120px;
          box-sizing: border-box;
        }

        .magic-faq-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
        }

        /* ── Section Header ── */
        .magic-faq-header {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 52px;
        }

        .magic-faq-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: #3B5B82;
          letter-spacing: 0.01em;
        }

        .eyebrow-plus {
          font-size: 15px;
          font-weight: 500;
          color: #072042;
        }

        .magic-faq-heading {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(2rem, 3.4vw, 52px);
          font-weight: 400;
          line-height: 1.02;
          letter-spacing: -0.6px;
          text-transform: uppercase;
          color: #072042;
          margin: 0;
        }

        /* ── 2-Column Accordion Grid ── */
        .magic-faq-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          align-items: start;
        }

        .magic-faq-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .magic-faq-card {
          background: #FFFFFF;
          border: 1px solid rgba(7, 32, 66, 0.12);
          border-radius: 16px;
          padding: 24px 28px;
          box-sizing: border-box;
          cursor: pointer;
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s ease, border-color 0.25s ease, background-color 0.25s ease;
          will-change: transform;
        }

        .magic-faq-card:hover {
          border-color: rgba(1, 128, 212, 0.45);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(7, 32, 66, 0.06);
        }

        .magic-faq-card.is-open {
          border-color: rgba(1, 128, 212, 0.55);
          box-shadow: 0 8px 26px rgba(1, 128, 212, 0.08);
        }

        .magic-faq-question-btn {
          width: 100%;
          background: transparent;
          border: none;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          cursor: pointer;
          text-align: left;
        }

        .magic-faq-question-text {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 22px;
          font-weight: 400;
          line-height: 1.25;
          letter-spacing: -0.01em;
          color: #072042;
          transition: color 0.2s ease;
        }

        .magic-faq-card:hover .magic-faq-question-text {
          color: #0180D4;
        }

        .magic-faq-chevron {
          color: #072042;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s ease;
        }

        .magic-faq-card:hover .magic-faq-chevron {
          color: #0180D4;
        }

        .magic-faq-chevron.rotated {
          transform: rotate(180deg);
          color: #0180D4;
        }

        .magic-faq-answer-wrap {
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid rgba(7, 32, 66, 0.08);
          animation: faqAnswerFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes faqAnswerFadeIn {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .magic-faq-answer-text {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.6;
          color: #264870;
          margin: 0;
        }

        @media (max-width: 900px) {
          .magic-faq-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .magic-faq-col {
            gap: 14px;
          }
        }

        @media (max-width: 640px) {
          .magic-faq-section {
            padding: 64px 16px 84px;
          }

          .magic-faq-heading {
            font-size: 2.15rem !important;
            letter-spacing: -0.5px !important;
            line-height: 1.04 !important;
          }

          .magic-faq-card {
            padding: 20px 22px;
          }

          .magic-faq-question-text {
            font-size: 20px;
          }
        }
      `}</style>
    </section>
  )
}
