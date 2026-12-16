'use client'
import React from 'react'
import { Check, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const movingPlans = [
  {
    id: 'starter',
    badge: 'Apartment Move',
    tag: 'Quick & Affordable (~10 CBM)',
    price: 'KES 15,000',
    usd: '~$115 USD',
    period: '/ move (@ KES 1,500/CBM)',
    subtitle: 'Ideal for studio / 1-bedroom apartments within Nairobi',
    btnText: 'Book Apartment Move',
    link: '/quote?package=apartment',
    headerBg: '#F2F4F7',
    popular: false,
    features: [
      'Rate: KES 1,500 per CBM within Nairobi',
      '2 Uniformed Professional Movers',
      'Dedicated 2-Tonne Box Truck',
      'Heavy-duty moving blankets & straps',
      'Floor runners & door jamb pads',
      'Complimentary basic transit insurance',
      'Zero stairs surcharge guarantee',
      '24/7 Customer coordination support',
    ],
  },
  {
    id: 'standard',
    badge: 'Standard Home Move',
    tag: 'Most Popular · Best Value (~20-25 CBM)',
    popular: true,
    price: 'KES 30,000',
    usd: '~$230 USD',
    period: '/ move (@ KES 1,500/CBM)',
    subtitle: 'Complete solution for 2 to 3 bedroom homes in Nairobi',
    btnText: 'Book Standard Move',
    link: '/quote?package=standard-home',
    headerBg: 'linear-gradient(180deg, #E2E8F8 0%, #D8E2F8 100%)',
    features: [
      'Rate: KES 1,500 per CBM within Nairobi',
      '3-4 Certified Professional Movers',
      'Large 4-Tonne Enclosed Truck',
      'Full furniture disassembly & reassembly',
      'Wardrobe boxes with hanging bars',
      'TV flight cases & mattress protection',
      'Room-by-room box placement',
      'Enhanced Goods-in-Transit insurance',
      'Flexible reschedule up to 24 hrs prior',
    ],
  },
  {
    id: 'vip',
    badge: 'VIP White-Glove Relocation',
    tag: 'All-Inclusive Luxury (~35-45 CBM)',
    price: 'KES 52,500',
    usd: '~$400 USD',
    period: '/ move (@ KES 1,500/CBM)',
    subtitle: 'Zero effort needed: we pack, move, unpack, and arrange',
    btnText: 'Book VIP Relocation',
    link: '/quote?package=vip-white-glove',
    headerBg: '#F2F4F7',
    popular: false,
    features: [
      'Rate: KES 1,500 per CBM within Nairobi',
      'Full Crew (5+ Movers & Packing Pros)',
      'Large Multi-Fleet or 7-Tonne Truck',
      '100% turnkey full packing & unpacking',
      'Custom wooden crates for chandeliers & art',
      'Furniture placement & wall hangings mount',
      'All boxes, tape & packing materials included',
      'Personal Dedicated Move Coordinator',
      'Full replacement insurance coverage',
    ],
  },
]

export default function PricingPlans() {
  return (
    <section className="pricing-section-wrapper" id="pricing">
      <div className="pricing-section-container">
        <span className="pricing-eyebrow">TRANSPARENT MOVING RATES</span>
        <h2 className="pricing-section-title">Guaranteed Flat-Rate Packages</h2>
        <p className="pricing-section-subtitle">
          No surprise fuel charges, no unexpected staircase fees. What we quote is what you pay on moving day.
        </p>

        <div className="pricing-grid">
          {movingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.popular ? 'popular-card' : ''}`}
            >
              {/* Top Rounded Header Capsule */}
              <div className="pricing-card-header" style={{ background: plan.headerBg }}>
                <div className="pricing-badge-row">
                  <span className="pricing-badge">{plan.badge}</span>
                  {plan.popular && (
                    <span className="pricing-popular-pill">
                      <Sparkles size={11} /> POPULAR
                    </span>
                  )}
                </div>

                <div className="pricing-price-wrap">
                  <span className="price-main">{plan.price}</span>
                  <span className="pricing-period">{plan.period}</span>
                </div>
                <div className="pricing-usd-tag">{plan.usd}</div>
                <div className="pricing-subtext">{plan.subtitle}</div>

                <Link href={plan.link} className={`pricing-btn ${plan.popular ? 'popular-btn' : ''}`}>
                  <span>{plan.btnText}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Features List */}
              <ul className="pricing-features-list">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="pricing-feature-item">
                    <Check size={16} strokeWidth={2.6} className="pricing-check-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .pricing-section-wrapper {
          background: #FFFFFF;
          padding: 80px 0;
          width: 100%;
          border-top: 1px solid #E2E8F0;
        }

        .pricing-section-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .pricing-eyebrow {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #23A783;
          margin-bottom: 8px;
        }

        .pricing-section-title {
          font-family: 'Sora', sans-serif;
          font-size: clamp(2rem, 4vw, 2.75rem);
          font-weight: 800;
          color: #0D1117;
          letter-spacing: -0.03em;
          margin-bottom: 10px;
          text-align: center;
        }

        .pricing-section-subtitle {
          font-size: 15px;
          color: #4B5563;
          font-weight: 500;
          margin-bottom: 48px;
          text-align: center;
          max-width: 680px;
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          width: 100%;
        }

        .pricing-card {
          background: #FFFFFF;
          border-radius: 26px;
          padding: 14px 14px 30px;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.03);
          display: flex;
          flex-direction: column;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .pricing-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.08);
        }

        .popular-card {
          border: 2px solid #23A783;
          box-shadow: 0 12px 32px rgba(35, 167, 131, 0.12);
        }

        .pricing-card-header {
          border-radius: 20px;
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
        }

        .pricing-badge-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .pricing-badge {
          display: inline-flex;
          align-items: center;
          background: #FFFFFF;
          border-radius: 9999px;
          padding: 5px 14px;
          font-size: 11.5px;
          font-weight: 800;
          color: #1F2937;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
        }

        .pricing-popular-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #0D1117;
          color: #E1FB00;
          border-radius: 9999px;
          padding: 4px 10px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.05em;
        }

        .pricing-price-wrap {
          display: flex;
          align-items: baseline;
          gap: 6px;
        }

        .price-main {
          font-family: 'Sora', sans-serif;
          font-size: clamp(1.8rem, 2.8vw, 2.3rem);
          font-weight: 900;
          color: #0D1117;
          letter-spacing: -0.03em;
          line-height: 1.1;
        }

        .pricing-period {
          font-size: 14px;
          font-weight: 600;
          color: #64748B;
        }

        .pricing-usd-tag {
          font-size: 12px;
          color: #059669;
          font-weight: 700;
          margin: 4px 0 10px;
        }

        .pricing-subtext {
          font-size: 12.5px;
          font-weight: 600;
          color: #4B5563;
          margin-bottom: 18px;
          line-height: 1.45;
          min-height: 36px;
        }

        .pricing-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          background: #0D1117;
          color: #FFFFFF;
          border-radius: 10px;
          padding: 13px 18px;
          font-size: 12.5px;
          font-weight: 800;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          text-align: center;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .pricing-btn:hover {
          background: #23A783;
          color: #FFFFFF;
        }

        .popular-btn {
          background: #23A783;
          box-shadow: 0 4px 14px rgba(35, 167, 131, 0.4);
        }

        .popular-btn:hover {
          background: #1C8E6F;
        }

        .pricing-features-list {
          list-style: none;
          padding: 22px 12px 6px;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .pricing-feature-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          font-weight: 600;
          color: #374151;
        }

        .pricing-check-icon {
          color: #23A783;
          flex-shrink: 0;
        }

        @media (max-width: 991px) {
          .pricing-section-container {
            padding: 36px 18px 44px;
            border-radius: 20px;
          }
          .pricing-grid {
            grid-template-columns: 1fr;
            max-width: 480px;
          }
        }
      `}</style>
    </section>
  )
}
