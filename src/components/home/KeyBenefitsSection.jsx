'use client'
import React from 'react'

const processSteps = [
  {
    number: '01',
    title: 'PLAN YOUR MOVE',
    description:
      'Tell us where you are moving, what needs to be transported, and your preferred date. We will review the details, answer your questions, and provide a clear moving plan with upfront pricing.',
    image: '/images/overview-crates-truck.webp',
    imageAlt: 'Magic Movers coordinator surveying and planning relocation cargo',
    imagePosition: 'left',
  },
  {
    number: '02',
    title: 'PACK & PREPARE',
    description:
      'Our team arrives on schedule, protects your furniture, and carefully packs and labels your belongings for safe, organized transport.',
    image: '/images/service-office-relocation.webp',
    imageAlt: 'Magic Movers crew carefully wrapping and protecting household furniture with blankets',
    imagePosition: 'right',
  },
  {
    number: '03',
    title: 'MOVE & SETTLE IN',
    description:
      'We securely load, transport, and unload everything at your new location. Each item is placed where you need it, helping you settle in faster with less stress.',
    image: '/images/process-residential-truck.webp',
    imageAlt: 'Magic Movers closed truck arriving at residential house ready for unloading and setup',
    imagePosition: 'left',
  },
]

export default function KeyBenefitsSection() {
  return (
    <section className="cardfly-our-process-section" id="our-process">
      <div className="our-process-container">
        {/* ── Top Header Row: Left Process Heading | Right Description ── */}
        <div className="our-process-header-row">
          <h2 className="our-process-heading">How Top Movers in Nairobi Deliver Flawless Relocations</h2>
          <p className="our-process-subtext">
            From your first quote to final room placement, see how leading moving companies in Nairobi keep every step organized, clear, and stress-free.
          </p>
        </div>

        {/* ── 3-Step Alternating Timeline Grid with Center Vertical Line & Badges ── */}
        <div className="our-process-timeline">
          {/* Continuous Vertical Center Line */}
          <div className="timeline-center-line" aria-hidden="true" />

          {processSteps.map((step) => {
            const isImageLeft = step.imagePosition === 'left'
            return (
              <div key={step.number} className="timeline-step-row">
                {/* Left Column */}
                <div className={`timeline-col timeline-col-left ${isImageLeft ? 'timeline-col-photo' : 'timeline-col-text'}`}>
                  {isImageLeft ? (
                    <div className="process-photo-card">
                      <img
                        src={step.image}
                        alt={step.imageAlt}
                        className="process-photo-img"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="process-text-block">
                      <h3 className="process-step-title">{step.title}</h3>
                      <p className="process-step-desc">{step.description}</p>
                    </div>
                  )}
                </div>

                {/* Center Column: Numbered Badge on the Vertical Line */}
                <div className="timeline-col-center">
                  <div className="timeline-number-badge">
                    <span>{step.number}</span>
                  </div>
                </div>

                {/* Right Column */}
                <div className={`timeline-col timeline-col-right ${isImageLeft ? 'timeline-col-text' : 'timeline-col-photo'}`}>
                  {isImageLeft ? (
                    <div className="process-text-block">
                      <h3 className="process-step-title">{step.title}</h3>
                      <p className="process-step-desc">{step.description}</p>
                    </div>
                  ) : (
                    <div className="process-photo-card">
                      <img
                        src={step.image}
                        alt={step.imageAlt}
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

      <style jsx>{`
        .cardfly-our-process-section {
          width: 100%;
          background: #EAF3FC;
          padding: 110px 24px 120px;
          box-sizing: border-box;
        }

        .our-process-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
        }

        /* ── Top Header Row ── */
        .our-process-header-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
          margin-bottom: 96px;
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
          max-width: 295px;
          margin: 0 0 4px 0;
        }

        /* ── Timeline Wrapper ── */
        .our-process-timeline {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 70px;
        }

        /* Center Vertical Divider Line */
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

        /* Each Alternating Step Row */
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

        /* Center Column Badge */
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

        /* Rounded Photo Card (531 x 295 on 1200px container, border-radius 28px) */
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

        /* Text Block */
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

        /* ── Responsive Breakpoints ── */
        @media (max-width: 1024px) {
          .cardfly-our-process-section {
            padding: 80px 20px 96px;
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

        @media (max-width: 768px) {
          .cardfly-our-process-section {
            padding: 64px 16px 80px;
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

          .our-process-heading {
            font-size: 2.15rem !important;
            letter-spacing: -0.5px !important;
            line-height: 1.04 !important;
          }
        }
      `}</style>
    </section>
  )
}
