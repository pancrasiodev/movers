'use client'
import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export default function SuccessStoriesSection() {
  return (
    <section className="success-section-wrapper" id="case-studies">
      <div className="success-container">
        {/* ── Top Row: Centered Story Content (Image Removed) ── */}
        <div className="success-header-centered">
          <span className="success-eyebrow">Client Success Stories</span>

          <h2 className="success-main-title">
            <span className="title-line">Delivering excellence across</span>
            <span className="title-line">every relocation</span>
          </h2>

          <blockquote className="success-quote">
            &ldquo;Relocating our entire regional headquarters and 80+ workstations over
            a single weekend seemed impossible, but Magic Movers executed it with zero downtime.
            Every server, crate, and desk arrived impeccably placed and ready for Monday morning.&rdquo;
          </blockquote>

          <div className="success-author-wrap">
            <span className="author-dash">—</span>
            <div className="author-meta">
              <span className="author-name">David Njuguna</span>
              <span className="author-role">Head of Operations, FinTech Hub Nairobi</span>
            </div>
          </div>

          <Link href="/contact" className="see-case-study-btn">
            <span>See Case Studies</span>
            <ArrowUpRight size={15} className="btn-arrow" />
          </Link>
        </div>

        {/* ── Bottom Row: 3 High-Impact Metric Cards with Friction-Killing Guarantees ── */}
        <div className="success-metrics-grid">
          {/* Card 1: Vibrant Yellow */}
          <div className="metric-stat-card card-yellow">
            <span className="metric-guarantee-tag">Zero Hidden Fees Guarantee</span>
            <div className="metric-number">25k+</div>
            <p className="metric-label">
              Completed relocations with 100% transparent, binding quotes. No surprise gate fees, fuel surcharges, or stair penalties.
            </p>
          </div>

          {/* Card 2: Pure Crisp White */}
          <div className="metric-stat-card card-white">
            <span className="metric-guarantee-tag">Guaranteed On-Time Dispatch</span>
            <div className="metric-number">99.4%</div>
            <p className="metric-label">
              Punctual arrival and zero-damage record. Certified permanent crews arrive at your scheduled hour with dedicated sealed container trucks.
            </p>
          </div>

          {/* Card 3: Solid Royal Blue */}
          <div className="metric-stat-card card-blue">
            <span className="metric-guarantee-tag">100% Transit Insured</span>
            <div className="metric-number">100%</div>
            <p className="metric-label">
              Full underwritten Goods-in-Transit cover. From fragile glassware and art to enterprise servers, every item is protected door-to-door.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .success-section-wrapper {
          width: 100%;
          background: #0180D4;
          padding: 120px 32px 80px;
          box-sizing: border-box;
          overflow: hidden;
          border: none;
        }

        .success-container {
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
        }

        /* ── Centered Story Content ── */
        .success-header-centered {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 860px;
          margin: 0 auto 72px auto;
        }

        .success-eyebrow {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 20px;
          display: inline-block;
          text-align: center;
        }

        .success-main-title {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(2.4rem, 4.4vw, 3.8rem);
          font-weight: 400;
          color: #FFFFFF;
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin: 0 0 28px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .title-line {
          display: block;
          text-align: center;
        }

        .success-quote {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(1.22rem, 1.95vw, 1.5rem);
          line-height: 1.68;
          font-weight: 400;
          color: #FFFFFF;
          margin: 0 auto 32px auto;
          max-width: 820px;
          padding: 0;
          border: none;
          letter-spacing: -0.01em;
          text-align: center;
        }

        .success-author-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 38px;
          text-align: center;
        }

        .author-dash {
          color: rgba(255, 255, 255, 0.7);
          font-size: 18px;
        }

        .author-meta {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .author-name {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 16.5px;
          font-weight: 600;
          color: #FFFFFF;
          letter-spacing: -0.01em;
        }

        .author-role {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 14.5px;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.88);
        }

        .see-case-study-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FFFFFF;
          color: #0180D4;
          border-radius: 9999px;
          padding: 13px 26px;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 14.5px;
          font-weight: 700;
          letter-spacing: -0.01em;
          text-decoration: none;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
          transition: all 0.2s ease;
          margin: 0 auto;
        }

        .see-case-study-btn:hover {
          background: #F0F7FF;
          color: #005F9E;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
        }

        .btn-arrow {
          transition: transform 0.2s ease;
        }

        .see-case-study-btn:hover .btn-arrow {
          transform: translate(2px, -2px);
        }

        /* ── Bottom Metrics Grid ── */
        .success-metrics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .metric-stat-card {
          border-radius: 20px;
          padding: 42px 34px 38px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 200px;
          box-sizing: border-box;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }

        .metric-stat-card:hover {
          transform: translateY(-6px);
        }

        .metric-guarantee-tag {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 12px;
          opacity: 0.88;
        }

        .metric-number {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(2.9rem, 4.5vw, 4.2rem);
          font-weight: 500;
          line-height: 1;
          letter-spacing: -0.03em;
          margin-bottom: 16px;
        }

        .metric-label {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 16px;
          line-height: 1.6;
          margin: 0;
          font-weight: 450;
        }

        /* Card Colors: Yellow, White, Solid Blue */
        .card-yellow {
          background: #FBBF24;
          color: #0D1117;
          box-shadow: 0 12px 32px rgba(251, 191, 36, 0.22);
        }

        .card-yellow .metric-number {
          color: #0D1117;
        }

        .card-yellow .metric-label {
          color: #1E293B;
          font-weight: 450;
        }

        .card-white {
          background: #FFFFFF;
          color: #0D1117;
          box-shadow: 0 12px 32px rgba(255, 255, 255, 0.12);
        }

        .card-white .metric-number {
          color: #0D1117;
        }

        .card-white .metric-label {
          color: #475569;
        }

        .card-blue {
          background: #081726;
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.16);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
        }

        .card-blue .metric-guarantee-tag {
          color: #38BDF8;
        }

        .card-blue .metric-number {
          color: #FFFFFF;
        }

        .card-blue .metric-label {
          color: #E2E8F0;
        }

        /* ── Responsive ── */
        @media (max-width: 991px) {
          .success-section-wrapper {
            padding: 70px 20px 80px;
          }
          .success-header-centered {
            margin-bottom: 50px;
          }
          .success-metrics-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .metric-stat-card {
            min-height: auto;
            padding: 28px 24px;
          }
        }

        @media (max-width: 600px) {
          .success-section-wrapper {
            padding: 50px 16px 60px;
          }
          .success-main-title {
            font-size: clamp(1.9rem, 7vw, 2.4rem);
          }
          .title-line {
            white-space: normal;
          }
          .success-quote {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </section>
  )
}
