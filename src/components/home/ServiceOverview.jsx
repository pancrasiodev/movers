'use client'
import React from 'react'

const clientLogos = [
  { name: 'Glenmark', src: '/images/clients/glenmark.png' },
  { name: 'Sun King', src: '/images/clients/sunking.png' },
  { name: 'Airtel', src: '/images/clients/airtel.png' },
  { name: 'Médecins Sans Frontières', src: '/images/clients/msf.png' },
  { name: 'HFC Bank', src: '/images/clients/hfc.png' },
  { name: 'CFK Africa', src: '/images/clients/cfk-africa.png' },
  { name: 'Wilmar', src: '/images/clients/wilmar.png' },
  { name: 'Embassy of Somalia', src: '/images/clients/embassy-somalia.png' },
  { name: 'Judiciary of Kenya', src: '/images/clients/kenya-judiciary.png' },
  { name: 'Dairyland', src: '/images/clients/dairyland.png' },
  { name: 'Inchcape', src: '/images/clients/inchcape.png' },
  { name: 'Spiegel Design Group', src: '/images/clients/spiegel.png' },
  { name: 'GIZ Germany', src: '/images/clients/giz.png' },
  { name: 'ReelAnalytics', src: '/images/clients/reelanalytics.png' },
  { name: 'SAPTA', src: '/images/clients/sapta.png' },
  { name: 'Home Italian Kitchens', src: '/images/clients/home-kitchen.png' },
  { name: 'NOPE Africa', src: '/images/clients/nope.png' },
  { name: "Samaritan's Purse", src: '/images/clients/samaritans-purse.png' },
  { name: 'SICPA Security', src: '/images/clients/sicpa.png' },
  { name: 'COVAW Kenya', src: '/images/clients/covaw.png' },
]

export default function ServiceOverview({
  label = "We’re working with",
}) {
  return (
    <section className="magic-clients-card-section" id="working-with-strip">
      <div className="magic-clients-card">
        {/* Left Editorial Serif Label */}
        <div className="magic-clients-label-wrap">
          <p className="magic-clients-label">{label}</p>
        </div>

        {/* Right Continuous Marquee with Smooth Left & Right Fade-Out Mask */}
        <div className="magic-clients-marquee-viewport">
          <div className="magic-clients-marquee-track">
            {clientLogos.concat(clientLogos).map((logo, idx) => (
              <div key={`${logo.name}-${idx}`} className="magic-client-logo-item" title={logo.name}>
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="magic-client-logo-img"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .magic-clients-card-section {
          width: 100%;
          background: #EAF3FC;
          padding: 20px 10px 48px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
        }

        .magic-clients-card {
          width: 93.5%;
          max-width: 1440px;
          min-height: 140px;
          background: #F4F9FF;
          border: none;
          border-radius: 24px;
          padding: 30px 44px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 48px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(4, 22, 48, 0.04);
        }

        .magic-clients-label-wrap {
          flex-shrink: 0;
          padding-right: 12px;
        }

        .magic-clients-label {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 26px;
          font-weight: 400;
          line-height: 1.15;
          letter-spacing: -0.01em;
          color: #0D1117;
          margin: 0;
          white-space: nowrap;
        }

        .magic-clients-marquee-viewport {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          position: relative;
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(0, 0, 0, 0.25) 6%,
            black 16%,
            black 84%,
            rgba(0, 0, 0, 0.25) 94%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(0, 0, 0, 0.25) 6%,
            black 16%,
            black 84%,
            rgba(0, 0, 0, 0.25) 94%,
            transparent 100%
          );
          padding: 6px 0;
        }

        .magic-clients-marquee-track {
          display: flex;
          align-items: center;
          gap: 56px;
          width: max-content;
          will-change: transform;
          animation: magicMarqueeScroll 36s linear infinite;
        }

        .magic-clients-marquee-viewport:hover .magic-clients-marquee-track {
          animation-play-state: paused;
        }

        @keyframes magicMarqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .magic-client-logo-item {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 56px;
          flex-shrink: 0;
          padding: 0 6px;
          transition: transform 0.22s ease, opacity 0.22s ease;
        }

        .magic-client-logo-item:hover {
          transform: scale(1.06);
        }

        .magic-client-logo-img {
          height: 46px;
          max-height: 50px;
          width: auto;
          max-width: 160px;
          object-fit: contain;
          display: block;
          filter: contrast(1.06) saturate(1.08);
        }

        @media (max-width: 991px) {
          .magic-clients-card {
            width: 100%;
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
            padding: 24px 20px;
          }
          .magic-clients-marquee-viewport {
            width: 100%;
          }
        }
      `}</style>
    </section>
  )
}
