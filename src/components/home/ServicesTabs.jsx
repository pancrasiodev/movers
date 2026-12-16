'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import {
  Home,
  Building2,
  Truck,
  PackageCheck,
  CheckCircle,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react'

const movingServices = [
  {
    id: 'residential',
    tab: 'RESIDENTIAL MOVING',
    icon: Home,
    title: 'Seamless Residential & Apartment Relocation',
    desc: 'From high-rise apartments to multi-story villas, our courteous crew takes the stress out of moving day. We disassemble large beds, wrap couches in breathable protective blankets, box fragile glassware, and set everything up in your new rooms.',
    perks: [
      'Wardrobe boxes with hanging bars (clothes stay wrinkle-free)',
      'Floor runners, door-jamb pads & railing protectors',
      'Professional furniture disassembly and reassembly',
      'Unpacking & placement in designated rooms',
    ],
    btnText: 'BOOK HOME MOVE',
    link: '/contact?service=residential',
    bg: '#D2F5EA',
    badge: 'Most Requested',
    image: '/images/fast-websites.webp',
  },
  {
    id: 'corporate',
    tab: 'OFFICE & COMMERCIAL',
    icon: Building2,
    title: 'Zero-Downtime Corporate Office Moving',
    desc: 'Minimize disruption to your business operations. We perform overnight and weekend relocations for tech startups, corporate headquarters, law firms, and medical clinics with strict chain-of-custody documentation.',
    perks: [
      'Anti-static bubble wrapping for servers & IT equipment',
      'Color-coded office crate rental system',
      'Building Certificate of Insurance (COI) provided on request',
      'Modular desk & cubicle system breakdown & setup',
    ],
    btnText: 'GET OFFICE QUOTE',
    link: '/contact?service=corporate',
    bg: '#E2E7FD',
    badge: 'Business Specialists',
    image: '/images/customer-support.webp',
  },
  {
    id: 'long-distance',
    tab: 'LONG DISTANCE & UPCOUNTRY',
    icon: Truck,
    title: 'Cross-County & Long-Distance Moving',
    desc: 'Moving to the coast, the rift valley, or across borders? We provide direct-route, non-stop dedicated trucks with real-time GPS tracking so you always know the exact location of your goods.',
    perks: [
      'Direct door-to-door transit (no cargo sharing with strangers)',
      'Guaranteed pickup and delivery time windows',
      'Live GPS updates sent directly to your phone',
      'Heavy-duty weatherproof enclosed fleet',
    ],
    btnText: 'PLAN LONG DISTANCE',
    link: '/contact?service=long-distance',
    bg: '#FCE3F1',
    badge: 'Live GPS Tracking',
    image: '/images/webdesignanddev.webp',
  },
  {
    id: 'packing-storage',
    tab: 'PACKING & STORAGE',
    icon: PackageCheck,
    title: 'White-Glove Packing & Secure Climate Storage',
    desc: 'Enjoy a truly hands-off moving experience. Our packing specialists systematically pack your entire home with industrial-grade supplies, or store your household items in our 24/7 monitored warehouse.',
    perks: [
      'Custom wooden crating for chandeliers, marble & fine art',
      'Double-walled reinforced moving cartons',
      'Climate-controlled, pest-free, dry storage facilities',
      '24/7 video security and individualized access controls',
    ],
    btnText: 'EXPLORE PACKING & STORAGE',
    link: '/contact?service=packing-storage',
    bg: '#E8F8D6',
    badge: 'Full Protection',
    image: '/images/dashboards.webp',
  },
]

export default function ServicesTabs() {
  const [activeTab, setActiveTab] = useState(0)
  const currentService = movingServices[activeTab]
  const IconComponent = currentService.icon

  return (
    <section className="services-tabs-wrapper" id="services">
      <div className="services-tabs-container">
        {/* Section Header */}
        <div className="services-header">
          <span className="services-eyebrow">OUR SPECIALIZED SERVICES</span>
          <h2 className="services-title">Tailored Moving Solutions For Every Need</h2>
          <p className="services-subtitle">
            Whether moving down the street or across the country, our certified moving crews deliver care, speed, and absolute reliability.
          </p>
        </div>

        {/* Tab Selection Row */}
        <div className="services-nav-row" role="tablist">
          {movingServices.map((service, index) => {
            const isActive = activeTab === index
            const TabIcon = service.icon
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveTab(index)}
                className={`service-nav-btn ${isActive ? 'active' : ''}`}
                style={{
                  background: isActive ? service.bg : '#F4F4F6',
                }}
                role="tab"
                aria-selected={isActive}
              >
                <TabIcon size={16} className="tab-icon" />
                <span>{service.tab}</span>
              </button>
            )
          })}
        </div>

        {/* Main Service Card */}
        <div className="service-card" style={{ background: currentService.bg }}>
          {/* Left Column: Visual Showcase */}
          <div className="service-image-col">
            <div className="service-image-wrap">
              <img
                src={currentService.image}
                alt={currentService.title}
                className="service-image"
              />
              <span className="service-image-badge">{currentService.badge}</span>
            </div>
          </div>

          {/* Right Column: Detailed Info & Perks */}
          <div className="service-info-col">
            <div className="service-tag">
              <IconComponent size={15} />
              <span>{currentService.tab}</span>
            </div>

            <h3 className="service-card-title">{currentService.title}</h3>
            <p className="service-card-desc">{currentService.desc}</p>

            <div className="service-perks-list">
              {currentService.perks.map((perk, pIdx) => (
                <div key={pIdx} className="service-perk-item">
                  <CheckCircle size={16} className="perk-check" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>

            <div className="service-actions">
              <Link href={currentService.link} className="service-cta-btn">
                <span>{currentService.btnText}</span>
                <ArrowRight size={15} />
              </Link>
              <span className="service-guarantee-note">
                ✓ Free in-person or video survey included
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .services-tabs-wrapper {
          background: #FFFFFF;
          padding: 80px 0;
          width: 100%;
          border-top: 1px solid #E2E8F0;
        }

        .services-tabs-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .services-header {
          text-align: center;
          margin-bottom: 32px;
          max-width: 720px;
          margin-left: auto;
          margin-right: auto;
        }

        .services-eyebrow {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #23A783;
          margin-bottom: 8px;
          display: block;
        }

        .services-title {
          font-family: 'Sora', sans-serif;
          font-size: clamp(1.8rem, 3.2vw, 2.5rem);
          font-weight: 800;
          color: #0D1117;
          letter-spacing: -0.03em;
          margin: 0 0 10px 0;
        }

        .services-subtitle {
          font-size: 15px;
          color: #4B5563;
          margin: 0;
          line-height: 1.6;
        }

        .services-nav-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 28px;
          overflow-x: auto;
          scrollbar-width: none;
          padding-bottom: 4px;
        }

        .services-nav-row::-webkit-scrollbar {
          display: none;
        }

        .service-nav-btn {
          flex: 1;
          min-width: 180px;
          padding: 16px 18px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          font-family: 'Sora', sans-serif;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #0D1117;
          transition: all 0.25s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          white-space: nowrap;
        }

        .service-nav-btn:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }

        .service-card {
          border-radius: 24px;
          padding: 44px;
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 48px;
          align-items: center;
          transition: background-color 0.35s ease;
        }

        .service-image-col {
          width: 100%;
        }

        .service-image-wrap {
          width: 100%;
          height: 380px;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
          background: #FFFFFF;
          position: relative;
        }

        .service-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .service-image-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(13, 17, 23, 0.85);
          backdrop-filter: blur(8px);
          color: #E1FB00;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 6px 12px;
          border-radius: 8px;
        }

        .service-info-col {
          display: flex;
          flex-direction: column;
        }

        .service-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0D1117;
          background: rgba(255, 255, 255, 0.7);
          padding: 4px 10px;
          border-radius: 6px;
          width: fit-content;
          margin-bottom: 14px;
        }

        .service-card-title {
          font-family: 'Sora', sans-serif;
          font-size: clamp(1.8rem, 2.8vw, 2.4rem);
          font-weight: 800;
          color: #0D1117;
          letter-spacing: -0.03em;
          line-height: 1.18;
          margin: 0 0 14px 0;
        }

        .service-card-desc {
          font-size: 15px;
          line-height: 1.7;
          color: #374151;
          margin: 0 0 22px 0;
        }

        .service-perks-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 28px;
        }

        .service-perk-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13.5px;
          font-weight: 600;
          color: #1F2937;
        }

        .perk-check {
          color: #23A783;
          flex-shrink: 0;
        }

        .service-actions {
          display: flex;
          align-items: center;
          gap: 18px;
          flex-wrap: wrap;
        }

        .service-cta-btn {
          background: #0D1117;
          color: #FFFFFF;
          border-radius: 10px;
          padding: 14px 28px;
          font-weight: 800;
          font-size: 12.5px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
        }

        .service-cta-btn:hover {
          background: #000000;
          color: #FFFFFF;
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.25);
        }

        .service-guarantee-note {
          font-size: 12.5px;
          color: #4B5563;
          font-weight: 600;
        }

        @media (max-width: 991px) {
          .services-tabs-container {
            padding: 24px 18px 30px;
            border-radius: 20px;
          }
          .service-card {
            grid-template-columns: 1fr;
            padding: 28px 20px;
            gap: 28px;
          }
          .service-image-wrap {
            height: 250px;
          }
        }
      `}</style>
    </section>
  )
}
