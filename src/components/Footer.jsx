'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Footer() {
  const pathname = usePathname()
  if (pathname?.startsWith('/get-started') || pathname?.startsWith('/quote')) {
    return null
  }

  return (
    <footer className="magic-blue-footer-stage" id="footer">
      <div className="magic-blue-footer-outer-frame">
        {/* ── Column 1: Left Rounded Photo Card with Brand Name at Bottom-Left ── */}
        <div className="footer-photo-panel">
          <img
            src="/images/service-residential-moving.webp"
            alt="Magic Movers uniformed specialist carefully packing and loading household move"
            className="footer-photo-img"
            loading="eager"
          />
          <div className="footer-photo-gradient" aria-hidden="true" />
          <div className="footer-brand-watermark">Magic Movers</div>
        </div>

        {/* ── Column 2: Middle Contact, Service Areas & Copyright Card ── */}
        <div className="footer-middle-locations-card">
          <div className="locations-stack">
            <div className="location-group">
              <h3 className="footer-serif-heading">Contact</h3>
              <p className="location-detail">
                Mobile : <a href="tel:+254728159980" style={{ color: 'inherit', textDecoration: 'none' }}>+254 728 159 980</a>
              </p>
              <p className="location-detail">
                Email : <a href="mailto:info@magicmoving.co.ke" style={{ color: 'inherit', textDecoration: 'none' }}>info@magicmoving.co.ke</a>
              </p>
              <p className="location-detail">
                Location : Community Center, Opp. Quickmart, Bumbani Rd, Nairobi
              </p>
            </div>

            <div className="location-group">
              <h3 className="footer-serif-heading">Service Areas</h3>
              <ul className="footer-link-list">
                <li>
                  <Link href="/movers-in-nairobi/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    Movers in Nairobi
                  </Link>
                </li>
                <li>
                  <Link href="/movers-in-kiambu/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    Movers in Kiambu
                  </Link>
                </li>
                <li>
                  <Link href="/movers-in-thika/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    Movers in Thika
                  </Link>
                </li>
                <li>
                  <Link href="/movers-in-kenya/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    Relocation Across Kenya
                  </Link>
                </li>
                <li>
                  <Link href="/locations/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    View All Service Areas &rarr;
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-copyright-block">
            <p className="copyright-line">
              &copy;{new Date().getFullYear()} Magic Movers Kenya. All rights reserved.
            </p>
            <p className="powered-line">Move Better across Nairobi &amp; Kenya</p>
          </div>
        </div>

        {/* ── Column 3: Right Stacked Quick Links Card + Yellow CTA Card ── */}
        <div className="footer-right-col-stack">
          {/* Top Card: Quick Link + Others */}
          <div className="footer-links-card">
            <div className="links-section">
              <h3 className="footer-serif-heading">Quick Link</h3>
              <ul className="footer-link-list">
                <li>
                  <Link href="/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/locations/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    Locations
                  </Link>
                </li>
                <li>
                  <Link href="/blog/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    Blog &amp; Guides
                  </Link>
                </li>
                <li>
                  <Link href="/about/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/gallery/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/academy/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    Academy
                  </Link>
                </li>
                <li>
                  <Link href="/faq/" style={{ color: 'rgba(255,255,255,0.92)', textDecoration: 'none' }}>
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div className="links-section others-section">
              <h3 className="footer-serif-heading">Directory</h3>
              <ul className="footer-link-list">
                <li>
                  <Link href="/contact/" style={{ color: 'rgba(255,255,255,0.82)', textDecoration: 'none' }}>
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/sitemap/" style={{ color: 'rgba(255,255,255,0.82)', textDecoration: 'none' }}>
                    HTML Sitemap
                  </Link>
                </li>
                <li>
                  <Link href="/about/testimonials/" style={{ color: 'rgba(255,255,255,0.82)', textDecoration: 'none' }}>
                    Testimonials
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Card: Need Professional Moving Help? + Yellow CTA */}
          <div className="footer-cta-card">
            <div className="cta-card-text">
              <h3 className="footer-serif-heading">Need Professional Moving Help?</h3>
              <p className="cta-card-desc">
                Let Magic Movers take care of the hard work so you can enjoy a hassle-free move.
              </p>
            </div>

            <Link
              href="/quote/"
              className="footer-book-yellow-btn"
              style={{
                backgroundColor: '#FACC15',
                color: '#072042',
                borderRadius: '9999px',
                padding: '16px 28px',
                fontFamily: "'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif",
                fontSize: '15.5px',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                width: '100%',
                boxSizing: 'border-box',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
              }}
            >
              <span style={{ fontSize: '18px', fontWeight: 700, lineHeight: 1 }}>+</span>
              <span>Book Move</span>
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .magic-blue-footer-stage {
          width: 100%;
          background: linear-gradient(180deg, #EAF3FC 0%, #C6E1FA 48%, #8EC2F2 100%);
          border-top: 1px solid rgba(1, 128, 212, 0.18);
          padding: 36px 24px 32px;
          box-sizing: border-box;
        }

        /* Outer Rounded Sky Blue Gradient Container Frame */
        .magic-blue-footer-outer-frame {
          width: 100%;
          max-width: 1392px;
          margin: 0 auto;
          background: linear-gradient(145deg, #041E42 0%, #08336B 50%, #0B468C 100%);
          border: 2px solid rgba(29, 150, 236, 0.42);
          border-radius: 26px;
          padding: 14px;
          box-sizing: border-box;
          display: grid;
          grid-template-columns: 1.22fr 1fr 0.86fr;
          gap: 14px;
          min-height: 730px;
          box-shadow: 0 24px 60px rgba(4, 22, 48, 0.28);
        }

        /* ── Column 1: Photo Panel ── */
        .footer-photo-panel {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          min-height: 700px;
          background: #072042;
          border: none;
        }

        .footer-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        .footer-photo-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(4, 24, 54, 0.88) 0%,
            rgba(1, 102, 184, 0.22) 45%,
            transparent 100%
          );
          pointer-events: none;
        }

        .footer-brand-watermark {
          position: absolute;
          bottom: 24px;
          left: 28px;
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(3.2rem, 4.8vw, 68px);
          font-weight: 400;
          line-height: 0.95;
          letter-spacing: -0.02em;
          color: #FFFFFF;
          z-index: 2;
        }

        /* ── Column 2: Middle Locations Card (Rich Sky Blue Gradient) ── */
        .footer-middle-locations-card {
          background: linear-gradient(
            165deg,
            #1D96EC 0%,
            #0178CA 52%,
            #064B8E 100%
          );
          border: none;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
          border-radius: 20px;
          padding: 36px 32px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .locations-stack {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .location-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .footer-serif-heading {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 24px;
          font-weight: 400;
          line-height: 1.2;
          color: #FFFFFF;
          margin: 0 0 4px 0;
        }

        .location-detail {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14.5px;
          font-weight: 400;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.9);
          margin: 0;
        }

        .footer-copyright-block {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
        }

        .copyright-line,
        .powered-line {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.45;
          color: rgba(255, 255, 255, 0.85);
          margin: 0;
        }

        /* ── Column 3: Right Stacked Cards (Rich Sky Blue Gradient) ── */
        .footer-right-col-stack {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer-links-card {
          background: linear-gradient(
            165deg,
            #1D96EC 0%,
            #0178CA 55%,
            #074E92 100%
          );
          border: none;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
          border-radius: 20px;
          padding: 36px 32px;
          box-sizing: border-box;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 28px;
        }

        .links-section {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-link-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 9px;
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14.5px;
        }

        .footer-cta-card {
          background: linear-gradient(
            165deg,
            #1A91E6 0%,
            #016FB9 55%,
            #064482 100%
          );
          border: none;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
          border-radius: 20px;
          padding: 30px 28px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 22px;
        }

        .cta-card-text {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .cta-card-desc {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.9);
          margin: 0;
        }

        @media (max-width: 1080px) {
          .magic-blue-footer-outer-frame {
            grid-template-columns: 1fr;
          }

          .footer-photo-panel {
            min-height: 380px;
            height: 380px;
          }
        }

        @media (max-width: 640px) {
          .magic-blue-footer-stage {
            padding: 0 12px 20px;
          }

          .magic-blue-footer-outer-frame {
            padding: 10px;
            border-radius: 20px;
          }

          .footer-photo-panel {
            min-height: 280px;
            height: 280px;
          }

          .footer-middle-locations-card,
          .footer-links-card,
          .footer-cta-card {
            padding: 26px 22px;
          }
        }
      `}</style>
    </footer>
  )
}
