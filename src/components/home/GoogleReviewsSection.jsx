'use client'
import React from 'react'

const reviewsData = [
  {
    id: 1,
    text: 'They packed our home quickly and carefully, labeled everything clearly, and helped us settle into the new place without the usual moving stress.',
    author: 'Kariuki Muriuki',
    handle: '@kariukimuriuki',
  },
  {
    id: 2,
    text: 'Professional, careful, and dependable. Every item arrived safely, and the movers were helpful throughout the day.',
    author: 'Dr. Mary Mwangi',
    handle: '@marymwangi',
  },
  {
    id: 3,
    text: 'The team arrived on time, handled every box carefully, and made our move completely stress-free.',
    author: 'David Njuguna',
    handle: '@davidnjuguna',
  },
  {
    id: 4,
    text: 'From packing our furniture to unloading at the new house, everything was organized, efficient, and handled with genuine care.',
    author: "Kefas Ndung'u",
    handle: '@kefasndungu',
  },
  {
    id: 5,
    text: 'Fine bone china and crystal glasses were double-wrapped, paintings secured in custom wooden protectors, and clothes stayed on hangers.',
    author: 'Mwaniki Gitau',
    handle: '@mwanikigitau',
  },
  {
    id: 6,
    text: 'Courteous, punctual, and efficient. What would have taken a whole week was completed in 4.5 hours flat with zero hidden fees.',
    author: 'Pancrasio Kariuki',
    handle: '@pancrasiokariuki',
  },
]

export default function GoogleReviewsSection() {
  const marqueeList = [...reviewsData, ...reviewsData]

  return (
    <section className="cardfly-reviews-blue-section" id="google-reviews">
      {/* ── Giant Faded "REVIEWS" Watermark Header ── */}
      <div className="reviews-watermark-wrap" aria-hidden="true">
        <span className="reviews-watermark-text">REVIEWS</span>
      </div>

      {/* Semantic H2 with Primary Keyword for SEO */}
      <h2 className="reviews-semantic-heading">
        Why Clients Rate Us the Best Movers in Nairobi
      </h2>

      {/* ── Continuous Horizontal Marquee of Frosted Blue Review Cards ── */}
      <div className="reviews-marquee-viewport">
        <div className="reviews-marquee-track">
          {marqueeList.map((review, idx) => (
            <div key={`${review.id}-${idx}`} className="cardfly-review-card">
              <p className="cardfly-review-quote">{review.text}</p>

              <div className="cardfly-review-author-row">
                <div className="cardfly-review-initials-badge">
                  {review.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div className="cardfly-review-author-meta">
                  <span className="cardfly-review-name">{review.author}</span>
                  <div className="cardfly-review-stars-row">
                    <span className="stars-gold">★★★★★</span>
                    <span className="verified-pill">Verified Client</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .cardfly-reviews-blue-section {
          width: 100%;
          background: #0180D4;
          padding: 96px 0 120px;
          box-sizing: border-box;
          overflow: hidden;
          position: relative;
        }

        /* ── Giant Faded "REVIEWS" Watermark Header ── */
        .reviews-watermark-wrap {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto -36px;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          height: 220px;
          opacity: 0.22;
          user-select: none;
          pointer-events: none;
        }

        .reviews-watermark-text {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(6rem, 20vw, 290px);
          font-weight: 400;
          line-height: 0.92;
          letter-spacing: -0.025em;
          text-transform: uppercase;
          text-align: center;
          white-space: nowrap;
          margin: 0;
          background-image: linear-gradient(
            0deg,
            rgba(255, 255, 255, 0) 24%,
            #FFFFFF 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }

        .reviews-semantic-heading {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(1.8rem, 3.2vw, 2.6rem);
          font-weight: 400;
          color: #FFFFFF;
          text-align: center;
          margin: -15px auto 36px;
          line-height: 1.2;
          letter-spacing: -0.01em;
          position: relative;
          z-index: 2;
          max-width: 900px;
          padding: 0 24px;
        }

        /* ── Continuous Marquee Track ── */
        .reviews-marquee-viewport {
          position: relative;
          z-index: 2;
          width: 100%;
          overflow: hidden;
        }

        .reviews-marquee-track {
          display: flex;
          align-items: stretch;
          gap: 24px;
          width: max-content;
          will-change: transform;
          animation: cardflyReviewsScroll 48s linear infinite;
          padding: 8px 20px;
        }

        .reviews-marquee-viewport:hover .reviews-marquee-track {
          animation-play-state: paused;
        }

        @keyframes cardflyReviewsScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        /* ── Individual Review Card (Spacious 420px width, generous padding & 18px text) ── */
        .cardfly-review-card {
          width: 420px;
          min-height: 390px;
          flex-shrink: 0;
          background: rgba(255, 255, 255, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 26px;
          padding: 38px 36px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 28px;
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
          will-change: transform;
        }

        .cardfly-review-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.24);
          border-color: rgba(255, 255, 255, 0.48);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.22);
        }

        .cardfly-review-quote {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 18px;
          font-weight: 450;
          line-height: 1.68;
          letter-spacing: -0.01em;
          color: #FFFFFF;
          margin: 0;
        }

        .cardfly-review-author-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: auto;
        }

        .cardfly-review-initials-badge {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.22);
          border: 1px solid rgba(255, 255, 255, 0.35);
          color: #FFFFFF;
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 20px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          letter-spacing: 0.04em;
          transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.28s ease;
        }

        .cardfly-review-card:hover .cardfly-review-initials-badge {
          transform: scale(1.08);
          background: rgba(255, 255, 255, 0.32);
        }

        .cardfly-review-stars-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .stars-gold {
          color: #FACC15;
          font-size: 14px;
          letter-spacing: 2px;
          line-height: 1;
        }

        .verified-pill {
          font-size: 11px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.88);
          background: rgba(255, 255, 255, 0.16);
          padding: 2px 7px;
          border-radius: 9999px;
          letter-spacing: 0.02em;
        }

        .cardfly-review-author-meta {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .cardfly-review-name {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 16.5px;
          font-weight: 600;
          line-height: 1.3;
          color: #FFFFFF;
        }

        .cardfly-review-handle {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14px;
          font-weight: 450;
          line-height: 1.3;
          color: rgba(255, 255, 255, 0.84);
        }

        @media (max-width: 768px) {
          .cardfly-reviews-blue-section {
            padding: 64px 0 84px;
          }

          .reviews-watermark-wrap {
            height: 110px;
            margin-bottom: -18px;
          }

          .cardfly-review-card {
            width: 310px;
            height: 330px;
            padding: 24px 22px;
          }
        }
      `}</style>
    </section>
  )
}
