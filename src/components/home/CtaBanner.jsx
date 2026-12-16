'use client'
import React from 'react'
import Link from 'next/link'
import { PhoneCall, ArrowRight, ShieldCheck, Calendar } from 'lucide-react'

export default function CtaBanner() {
  return (
    <section className="cta-banner-wrapper">
      <div className="cta-banner-card">
        {/* Left Column */}
        <div className="cta-banner-left">
          <span className="cta-eyebrow">FAST &amp; RELIABLE RELOCATION</span>
          <h2 className="cta-title">Ready for a Completely Stress-Free Move?</h2>
          <p className="cta-desc">
            Book your moving date early to lock in our guaranteed flat rate. Our certified moving crew handles all the heavy lifting, packing, and furniture setup so you can enjoy your new home.
          </p>

          <div className="cta-action-row">
            <Link href="/contact" className="cta-primary-btn">
              <span>GET INSTANT FREE QUOTE</span>
              <ArrowRight size={15} />
            </Link>

            <a href="tel:+254700000000" className="cta-phone-btn">
              <PhoneCall size={16} />
              <span>Call a Move Specialist</span>
            </a>
          </div>

          <div className="cta-badges-row">
            <span className="cta-mini-badge">
              <ShieldCheck size={14} color="#0D1117" /> 100% Insured Transit
            </span>
            <span className="cta-mini-badge">
              <Calendar size={14} color="#0D1117" /> Same-Day &amp; Weekend Booking
            </span>
          </div>
        </div>

        {/* Right Column Image */}
        <div className="cta-banner-right">
          <img
            src="/images/cta-team-collab.webp"
            alt="Professional Movers coordination crew"
            className="cta-banner-image"
          />
          <div className="cta-overlay-badge">
            <span className="overlay-badge-dot" />
            <span>Dispatched Daily across All Counties</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cta-banner-wrapper {
          background: #F8FAFC;
          padding: 80px 0;
          width: 100%;
          border-top: 1px solid #E2E8F0;
        }

        .cta-banner-card {
          max-width: 1280px;
          margin: 0 auto;
          border-radius: 24px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
        }

        .cta-banner-left {
          background: #F3F99D;
          padding: 64px 54px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          text-align: left;
        }

        .cta-eyebrow {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #4B5563;
          margin-bottom: 14px;
          display: block;
        }

        .cta-title {
          font-family: 'Sora', sans-serif;
          font-size: clamp(2.1rem, 3.8vw, 3rem);
          font-weight: 800;
          color: #0D1117;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 16px;
        }

        .cta-desc {
          font-size: 15px;
          line-height: 1.7;
          color: #374151;
          margin-bottom: 32px;
          max-width: 520px;
        }

        .cta-action-row {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 24px;
        }

        .cta-primary-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0D1117;
          color: #FFFFFF;
          border-radius: 10px;
          padding: 15px 30px;
          font-weight: 800;
          font-size: 12.5px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.2s ease;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
        }

        .cta-primary-btn:hover {
          background: #000000;
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.25);
        }

        .cta-phone-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(13, 17, 23, 0.1);
          border: 1.5px solid #0D1117;
          color: #0D1117;
          border-radius: 10px;
          padding: 14px 22px;
          font-weight: 700;
          font-size: 12.5px;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .cta-phone-btn:hover {
          background: #0D1117;
          color: #FFFFFF;
        }

        .cta-badges-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .cta-mini-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 700;
          color: #1F2937;
        }

        .cta-banner-right {
          width: 100%;
          height: 100%;
          min-height: 480px;
          background: #E5E7EB;
          position: relative;
        }

        .cta-banner-image {
          width: 100%;
          height: 100%;
          min-height: 480px;
          object-fit: cover;
          display: block;
        }

        .cta-overlay-badge {
          position: absolute;
          bottom: 24px;
          left: 24px;
          background: rgba(13, 17, 23, 0.88);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #FFFFFF;
          padding: 8px 16px;
          border-radius: 9999px;
          font-size: 11.5px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .overlay-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10B981;
          display: inline-block;
          box-shadow: 0 0 8px #10B981;
        }

        @media (max-width: 991px) {
          .cta-banner-wrapper {
            padding: 0 12px 40px;
          }
          .cta-banner-card {
            grid-template-columns: 1fr;
            border-radius: 20px;
          }
          .cta-banner-left {
            padding: 40px 24px 36px;
          }
          .cta-banner-right {
            min-height: 320px;
            height: 320px;
          }
          .cta-banner-image {
            min-height: 320px;
            height: 320px;
          }
        }
      `}</style>
    </section>
  )
}
