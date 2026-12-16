'use client'
import React, { useState } from 'react'

export default function ProcessSection() {
  const [imgSrc, setImgSrc] = useState('/images/team-fleet-crew.webp')

  return (
    <section className="cardfly-track-record-section" id="how-it-works">
      <div className="track-record-container">
        {/* ── Giant Faded "TRACK RECORD" Watermark Header ── */}
        <div className="track-record-watermark-wrap" aria-hidden="true">
          <span className="track-record-watermark-text">TRACK RECORD</span>
        </div>

        {/* Semantic H2 with Primary Keyword for SEO */}
        <h2 className="track-record-semantic-heading">
          Proven Track Record Among Moving Companies in Nairobi
        </h2>

        {/* ── 3-Column Bento Grid: Left Stats | Center Photo | Right Stats ── */}
        <div className="track-record-bento-grid">
          {/* Left Column: 2 Stacked Stat Cards */}
          <div className="track-record-col">
            <div className="track-record-stat-card">
              <div className="stat-number">850+</div>
              <p className="stat-label">Moves completed</p>
            </div>

            <div className="track-record-stat-card">
              <div className="stat-number">12+</div>
              <p className="stat-label">Years of moving experience</p>
            </div>
          </div>

          {/* Center Column: Full-Height Rounded Magic Movers Photo Card */}
          <div className="track-record-photo-card">
            <img
              src={imgSrc}
              alt="Magic Movers crew carefully packing and wrapping household items"
              onError={() => setImgSrc('/images/service-residential-moving.webp')}
              className="track-record-photo-img"
              loading="lazy"
            />
          </div>

          {/* Right Column: 2 Stacked Stat Cards */}
          <div className="track-record-col">
            <div className="track-record-stat-card">
              <div className="stat-number">98%</div>
              <p className="stat-label">On-time arrival rate</p>
            </div>

            <div className="track-record-stat-card">
              <div className="stat-number">24+</div>
              <p className="stat-label">Trained moving professionals</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cardfly-track-record-section {
          width: 100%;
          background: #0180D4;
          padding: 110px 24px 120px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .track-record-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* ── Giant Faded "TRACK RECORD" Watermark Header ── */
        .track-record-watermark-wrap {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          height: 198px;
          overflow: visible;
          opacity: 0.22;
          user-select: none;
          pointer-events: none;
          margin-bottom: -14px;
        }

        .track-record-watermark-text {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(5.5rem, 17.8vw, 250px);
          font-weight: 400;
          line-height: 1;
          letter-spacing: -0.024em;
          text-transform: uppercase;
          text-align: center;
          white-space: nowrap;
          margin: 0;
          background-image: linear-gradient(
            0deg,
            rgba(255, 255, 255, 0) 29.24%,
            #FFFFFF 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }

        .track-record-semantic-heading {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(1.8rem, 3.2vw, 2.6rem);
          font-weight: 400;
          color: #FFFFFF;
          text-align: center;
          margin: -10px 0 32px;
          line-height: 1.2;
          letter-spacing: -0.01em;
          position: relative;
          z-index: 2;
        }

        /* ── 3-Column Bento Grid ── */
        .track-record-bento-grid {
          position: relative;
          z-index: 2;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 10px;
          align-items: stretch;
        }

        .track-record-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        /* Individual Stat Card (Frosted Overlay on Our Lighter Brand Blue #0180D4) */
        .track-record-stat-card {
          background: rgba(255, 255, 255, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 22px;
          height: 184px;
          padding: 30px 28px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          text-align: center;
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
          will-change: transform;
        }

        .track-record-stat-card:hover {
          transform: translateY(-4px);
          background: rgba(255, 255, 255, 0.24);
          border-color: rgba(255, 255, 255, 0.45);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.15);
        }

        .stat-number {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: 58px;
          font-weight: 400;
          line-height: 1;
          letter-spacing: 0.02em;
          color: #FFFFFF;
          margin: 0;
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .track-record-stat-card:hover .stat-number {
          transform: scale(1.06);
        }

        .stat-label {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 16.5px;
          font-weight: 500;
          line-height: 1.48;
          letter-spacing: -0.01em;
          color: rgba(255, 255, 255, 0.96);
          max-width: 250px;
          margin: 0;
        }

        /* Center Rounded Photo Card (378px height = 184 + 10 + 184) */
        .track-record-photo-card {
          position: relative;
          width: 100%;
          height: 378px;
          border-radius: 24px;
          overflow: hidden;
          background: #006EB8;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
        }

        .track-record-photo-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.2);
        }

        .track-record-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .track-record-photo-card:hover .track-record-photo-img {
          transform: scale(1.04);
        }

        /* ── Responsive Breakpoints ── */
        @media (max-width: 1024px) {
          .cardfly-track-record-section {
            padding: 80px 20px 96px;
          }

          .track-record-watermark-wrap {
            height: 130px;
            margin-bottom: -10px;
          }

          .track-record-bento-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .track-record-col {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }

          .track-record-photo-card {
            height: 340px;
          }
        }

        @media (max-width: 640px) {
          .cardfly-track-record-section {
            padding: 64px 16px 76px;
          }

          .track-record-watermark-wrap {
            height: 82px;
            margin-bottom: -6px;
          }

          .track-record-col {
            grid-template-columns: 1fr;
          }

          .track-record-stat-card {
            height: 148px;
          }

          .track-record-photo-card {
            height: 280px;
          }
        }
      `}</style>
    </section>
  )
}
