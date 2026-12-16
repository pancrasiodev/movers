'use client'
import React from 'react'
import Link from 'next/link'
import { ShieldCheck, Clock, Award, Users, CheckCircle, ArrowRight } from 'lucide-react'

export default function WhyChooseUs() {
  return (
    <section className="why-section-wrapper" id="why-us">
      <div className="why-section-container">
        {/* 2-Column Split: Content Left, 2x2 Grid Right */}
        <div className="why-split-grid">
          {/* Left Column */}
          <div className="why-content-left">
            <span className="why-eyebrow">UNRIVALED MOVING STANDARDS</span>
            <h2 className="why-title">Your Most Cherished Possessions In The Safest Hands</h2>
            <p className="why-desc">
              Moving is more than transporting boxes—it's relocating your life and memories. We operate our own fleet of custom-built, hydraulic-lift enclosed trucks staffed by full-time movers who undergo rigorous safety, packing, and furniture handling training.
            </p>
            <div className="why-quick-checks">
              <div className="quick-check-row">
                <CheckCircle size={17} color="#0180D4" />
                <span>Zero day-of-move price increases, guaranteed in writing</span>
              </div>
              <div className="quick-check-row">
                <CheckCircle size={17} color="#0180D4" />
                <span>Real-time GPS truck tracking direct to your smartphone</span>
              </div>
            </div>
            <Link href="/contact" className="why-btn">
              <span>Schedule Free Survey</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Right Column: 2x2 Cards Grid in #F7F5F1 */}
          <div className="why-cards-grid">
            <div className="why-card">
              <div>
                <span className="why-card-label">BINDING FLAT RATES</span>
                <div className="why-card-stat">Zero Hidden Fees</div>
              </div>
              <p className="why-card-text">
                What we quote is exactly what you pay. We never charge surprise staircase fees, elevator delays, or fuel surcharges on moving day.
              </p>
            </div>

            <div className="why-card">
              <div>
                <span className="why-card-label">TOTAL PEACE OF MIND</span>
                <div className="why-card-stat">$1M Cargo Insurance</div>
              </div>
              <p className="why-card-text">
                Comprehensive full-value cargo insurance protects your fine art, grand pianos, marble dining tables, and high-end electronics.
              </p>
            </div>

            <div className="why-card">
              <div>
                <span className="why-card-label">GUARANTEED TIMELINES</span>
                <div className="why-card-stat">99.8% On-Time Record</div>
              </div>
              <p className="why-card-text">
                We know lease handovers have strict deadlines. Our dispatchers adhere to strict arrival windows so your schedule remains undisturbed.
              </p>
            </div>

            <div className="why-card">
              <div>
                <span className="why-card-label">CERTIFIED CREW</span>
                <div className="why-card-stat">100% Employed Movers</div>
              </div>
              <p className="why-card-text">
                No random day laborers. Every mover is background-checked, salaried, in uniform, and trained in heavy-lifting biomechanics.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .why-section-wrapper {
          background: #F8FAFC;
          padding: 80px 0;
          width: 100%;
          border-top: 1px solid #E2E8F0;
        }

        .why-section-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .why-split-grid {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 56px;
          align-items: center;
        }

        .why-content-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .why-eyebrow {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #0180D4;
          margin-bottom: 12px;
        }

        .why-title {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: clamp(2rem, 3.5vw, 2.6rem);
          font-weight: 700;
          color: #0D1117;
          letter-spacing: -0.03em;
          line-height: 1.18;
          margin-bottom: 16px;
        }

        .why-desc {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 15px;
          line-height: 1.75;
          color: #4B5563;
          margin-bottom: 22px;
        }

        .why-quick-checks {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 28px;
        }

        .quick-check-row {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13.5px;
          font-weight: 600;
          color: #1F2937;
        }

        .why-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0180D4;
          color: #FFFFFF;
          border-radius: 9999px;
          padding: 14px 32px;
          font-size: 12.5px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.2s ease;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.35);
        }

        .why-btn:hover {
          background: #006eb8;
          color: #FFFFFF;
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(1, 128, 212, 0.45);
        }

        .why-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .why-card {
          background: #F7F5F1;
          border-radius: 20px;
          padding: 24px 22px;
          border: 1px solid rgba(0, 0, 0, 0.03);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 175px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .why-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
        }

        .why-card-label {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #6B7280;
          margin-bottom: 8px;
          display: block;
        }

        .why-card-stat {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: #0D1117;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
          line-height: 1.25;
        }

        .why-card-text {
          font-size: 13px;
          line-height: 1.6;
          color: #4B5563;
          margin: 0;
        }

        @media (max-width: 991px) {
          .why-section-container {
            padding: 32px 20px 36px;
            border-radius: 20px;
          }
          .why-split-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .why-cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
