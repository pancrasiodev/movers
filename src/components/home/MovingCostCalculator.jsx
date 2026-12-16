'use client'
import React, { useState } from 'react'
import {
  Calculator,
  Truck,
  Users,
  Clock,
  Shield,
  CheckCircle2,
  Package,
  Layers,
  ArrowRight,
  Sparkles,
  Box,
} from 'lucide-react'

const RATE_PER_CBM_NAIROBI = 1500 // KES 1,500 per CBM within Nairobi

const moveSizes = [
  {
    id: 'studio',
    label: 'Studio / Bedsitter',
    cbm: 10,
    crew: 2,
    truck: '1.5-Tonne Van',
    hours: '2-3 hrs',
  },
  {
    id: '1bed',
    label: '1 Bedroom Apt',
    cbm: 15,
    crew: 2,
    truck: '2-Tonne Box Truck',
    hours: '3-4 hrs',
  },
  {
    id: '2bed',
    label: '2-3 Bedroom House',
    cbm: 25,
    crew: 4,
    truck: '3.5-Tonne Truck',
    hours: '4-6 hrs',
    popular: true,
  },
  {
    id: '4bed',
    label: '4+ Bedroom Villa',
    cbm: 45,
    crew: 6,
    truck: '7-Tonne Enclosed',
    hours: '6-8 hrs',
  },
  {
    id: 'office',
    label: 'Corporate Office',
    cbm: 60,
    crew: 8,
    truck: 'Dedicated Multi-Fleet',
    hours: '1-2 days',
  },
]

const distanceBrackets = [
  { id: 'local', label: 'Within Nairobi (Standard)', multiplier: 1, rateLabel: 'KES 1,500 / CBM' },
  { id: 'regional', label: 'Greater Nairobi (Kiambu, Ruiru, Kitengela)', multiplier: 1.25, rateLabel: 'KES 1,875 / CBM' },
  { id: 'interstate', label: 'Inter-County (Mombasa, Kisumu, Nakuru)', multiplier: 1.85, rateLabel: 'Long-Distance Corridor' },
]

export default function MovingCostCalculator() {
  const [selectedSize, setSelectedSize] = useState('2bed')
  const [customCbm, setCustomCbm] = useState(25)
  const [selectedDistance, setSelectedDistance] = useState('local')
  const [packingService, setPackingService] = useState(true)
  const [disassemblyService, setDisassemblyService] = useState(true)
  const [insuranceUpgrade, setInsuranceUpgrade] = useState(false)
  const [storageNeeded, setStorageNeeded] = useState(false)
  const [bookedToast, setBookedToast] = useState(false)

  const currentSizeObj = moveSizes.find((s) => s.id === selectedSize) || moveSizes[2]
  const currentDistanceObj = distanceBrackets.find((d) => d.id === selectedDistance) || distanceBrackets[0]

  // Base cost calculated strictly from CBM volume at KES 1,200/CBM within Nairobi
  const baseVolumeCost = customCbm * RATE_PER_CBM_NAIROBI * currentDistanceObj.multiplier

  let totalPrice = baseVolumeCost
  if (packingService) totalPrice += baseVolumeCost * 0.15 // Packing materials & extra labor
  if (disassemblyService) totalPrice += 2500 // Precision joinery bed/wardrobe breakdown & reassembly
  if (insuranceUpgrade) totalPrice += 3500 // Full value replacement insurance
  if (storageNeeded) totalPrice += 6000 // 1 Month secure storage

  const formattedPriceKes = Math.round(totalPrice).toLocaleString()
  const approxUsd = Math.round(totalPrice / 130)

  const handleSelectSize = (item) => {
    setSelectedSize(item.id)
    setCustomCbm(item.cbm)
  }

  const handleCbmChange = (val) => {
    const num = Math.max(5, Math.min(100, Number(val) || 5))
    setCustomCbm(num)
  }

  const handleBookNow = () => {
    setBookedToast(true)
    setTimeout(() => setBookedToast(false), 5000)
  }

  return (
    <section className="calc-section-wrapper" id="calculator">
      <div className="calc-section-container">
        <div className="calc-header-wrap">
          <div className="calc-eyebrow">
            <Calculator size={14} />
            <span>TRANSPARENT CBM ESTIMATOR</span>
          </div>
          <h2 className="calc-title">Instant Moving Cost Calculator</h2>
          <p className="calc-subtitle">
            Transparent volume-based pricing at <strong>KES 1,500 per CBM (cubic metre)</strong> within Nairobi. No surprise fees on moving day.
          </p>
          <div className="cbm-guarantee-pill">
            <CheckCircle2 size={15} color="#0180D4" />
            <span>Official Rate: KES 1,500 per CBM within Nairobi</span>
          </div>
        </div>

        <div className="calc-grid">
          {/* Controls Column */}
          <div className="calc-controls-card">
            {/* 1. Move Size */}
            <div className="calc-group">
              <label className="calc-group-label">
                <span className="step-num">1</span>
                <span>Select Your Property or House Size</span>
              </label>
              <div className="size-options-grid">
                {moveSizes.map((item) => {
                  const isSelected = selectedSize === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectSize(item)}
                      className={`size-option-btn ${isSelected ? 'active' : ''}`}
                    >
                      <div className="size-option-header">
                        <span className="size-option-label">{item.label}</span>
                        {item.popular && <span className="popular-chip">Popular</span>}
                      </div>
                      <span className="size-option-sub">
                        ~{item.cbm} CBM · {item.crew} Movers · {item.truck}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Fine-tune CBM Slider / Input */}
              <div className="cbm-fine-tune-box">
                <div className="cbm-tune-header">
                  <span className="tune-label">
                    <Box size={14} /> Estimated Volume (CBM / Cubic Metres):
                  </span>
                  <span className="tune-val-pill">{customCbm} CBM</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="80"
                  step="1"
                  value={customCbm}
                  onChange={(e) => handleCbmChange(e.target.value)}
                  className="cbm-slider"
                />
                <div className="cbm-scale-hints">
                  <span>5 CBM (Studio)</span>
                  <span>25 CBM (2-3 Bed)</span>
                  <span>50 CBM (Villa)</span>
                  <span>80 CBM (Office)</span>
                </div>
              </div>
            </div>

            {/* 2. Distance */}
            <div className="calc-group">
              <label className="calc-group-label">
                <span className="step-num">2</span>
                <span>Moving Route / Location</span>
              </label>
              <div className="distance-tabs">
                {distanceBrackets.map((dist) => {
                  const isSelected = selectedDistance === dist.id
                  return (
                    <button
                      key={dist.id}
                      type="button"
                      onClick={() => setSelectedDistance(dist.id)}
                      className={`dist-tab-btn ${isSelected ? 'active' : ''}`}
                    >
                      <span className="dist-title">{dist.label}</span>
                      <span className="dist-sub">{dist.rateLabel}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 3. Add-on Services */}
            <div className="calc-group">
              <label className="calc-group-label">
                <span className="step-num">3</span>
                <span>Optional Add-on Services</span>
              </label>
              <div className="addons-grid">
                <label className="addon-check-card">
                  <input
                    type="checkbox"
                    checked={packingService}
                    onChange={(e) => setPackingService(e.target.checked)}
                  />
                  <div className="addon-info">
                    <span className="addon-title">Full Packing &amp; Boxes</span>
                    <span className="addon-desc">Cartons, bubble wrap, labels &amp; packing by crew</span>
                  </div>
                </label>

                <label className="addon-check-card">
                  <input
                    type="checkbox"
                    checked={disassemblyService}
                    onChange={(e) => setDisassemblyService(e.target.checked)}
                  />
                  <div className="addon-info">
                    <span className="addon-title">Furniture Disassembly &amp; Setup (+KES 2,500)</span>
                    <span className="addon-desc">Beds, wardrobes, TVs &amp; appliances reconnected</span>
                  </div>
                </label>

                <label className="addon-check-card">
                  <input
                    type="checkbox"
                    checked={insuranceUpgrade}
                    onChange={(e) => setInsuranceUpgrade(e.target.checked)}
                  />
                  <div className="addon-info">
                    <span className="addon-title">VIP Full-Value Protection (+KES 3,500)</span>
                    <span className="addon-desc">100% replacement value coverage</span>
                  </div>
                </label>

                <label className="addon-check-card">
                  <input
                    type="checkbox"
                    checked={storageNeeded}
                    onChange={(e) => setStorageNeeded(e.target.checked)}
                  />
                  <div className="addon-info">
                    <span className="addon-title">1 Month Secure Storage (+KES 6,000)</span>
                    <span className="addon-desc">Guarded 24/7 CCTV surveillance facility</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="calc-summary-card">
            <div className="summary-badge">
              <Sparkles size={14} />
              <span>ESTIMATED SUMMARY</span>
            </div>

            <div className="price-display-box">
              <span className="price-label">Estimated Move Total</span>
              <div className="price-number-row">
                <span className="currency">KES</span>
                <span className="amount">{formattedPriceKes}</span>
              </div>
              <span className="price-cbm-sub">
                Based on {customCbm} CBM @ KES {RATE_PER_CBM_NAIROBI.toLocaleString()}/CBM
              </span>
              <span className="price-usd-sub">Approx. ~ ${approxUsd} USD</span>
            </div>

            <div className="summary-breakdown">
              <div className="breakdown-item">
                <span className="breakdown-label">
                  <Box size={16} /> Volume Calculated
                </span>
                <span className="breakdown-value">{customCbm} CBM</span>
              </div>
              <div className="breakdown-item">
                <span className="breakdown-label">
                  <Calculator size={16} /> Nairobi Rate Basis
                </span>
                <span className="breakdown-value">KES 1,500 / CBM</span>
              </div>
              <div className="breakdown-item">
                <span className="breakdown-label">
                  <Users size={16} /> Crew Size
                </span>
                <span className="breakdown-value">{currentSizeObj.crew} Certified Movers</span>
              </div>
              <div className="breakdown-item">
                <span className="breakdown-label">
                  <Truck size={16} /> Vehicle Assigned
                </span>
                <span className="breakdown-value">{currentSizeObj.truck}</span>
              </div>
              <div className="breakdown-item">
                <span className="breakdown-label">
                  <Clock size={16} /> Estimated Duration
                </span>
                <span className="breakdown-value">{currentSizeObj.hours}</span>
              </div>
              <div className="breakdown-item">
                <span className="breakdown-label">
                  <Shield size={16} /> Insurance
                </span>
                <span className="breakdown-value">
                  {insuranceUpgrade ? 'VIP Full Replacement' : 'Goods-in-Transit Included'}
                </span>
              </div>
            </div>

            <div className="summary-perks">
              <div className="perk-row">
                <CheckCircle2 size={15} color="#0180D4" />
                <span>Heavy-duty moving blankets &amp; tie straps included</span>
              </div>
              <div className="perk-row">
                <CheckCircle2 size={15} color="#0180D4" />
                <span>Floor &amp; doorframe protective coverings</span>
              </div>
              <div className="perk-row">
                <CheckCircle2 size={15} color="#0180D4" />
                <span>Zero hidden fuel or flight-of-stairs surcharge</span>
              </div>
            </div>

            <button type="button" onClick={handleBookNow} className="summary-book-btn">
              <span>Lock In This Rate &amp; Reserve Date</span>
              <ArrowRight size={16} />
            </button>

            {bookedToast && (
              <div className="calc-toast">
                <CheckCircle2 size={16} color="#059669" />
                <span>Date locked! Our move coordinator will WhatsApp you in 5 minutes.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .calc-section-wrapper {
          padding: 96px 24px;
          background: #090E18;
          color: #FFFFFF;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .calc-section-container {
          max-width: 1240px;
          margin: 0 auto;
        }

        .calc-header-wrap {
          text-align: center;
          max-width: 760px;
          margin: 0 auto 52px;
        }

        .calc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(1, 128, 212, 0.15);
          color: #0180D4;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 6px 14px;
          border-radius: 9999px;
          margin-bottom: 14px;
        }

        .calc-title {
          font-size: clamp(28px, 3.5vw, 42px);
          font-weight: 400;
          color: #FFFFFF;
          letter-spacing: -0.025em;
          margin: 0 0 12px;
        }

        .calc-subtitle {
          font-size: 16px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.7);
          margin: 0 0 16px;
        }

        .cbm-guarantee-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(1, 128, 212, 0.4);
          padding: 6px 16px;
          border-radius: 9999px;
          font-size: 13.5px;
          font-weight: 600;
          color: #FFFFFF;
        }

        .calc-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: 36px;
          align-items: flex-start;
        }

        @media (max-width: 991px) {
          .calc-grid {
            grid-template-columns: 1fr;
          }
        }

        .calc-controls-card {
          background: #0D121F;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 36px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .calc-group {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .calc-group-label {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 15.5px;
          font-weight: 600;
          color: #FFFFFF;
        }

        .step-num {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #0180D4;
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .size-options-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        @media (max-width: 600px) {
          .size-options-grid {
            grid-template-columns: 1fr;
          }
        }

        .size-option-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 16px;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
          color: #FFFFFF;
        }

        .size-option-btn:hover {
          border-color: rgba(1, 128, 212, 0.4);
          background: rgba(255, 255, 255, 0.07);
        }

        .size-option-btn.active {
          border-color: #0180D4;
          background: rgba(1, 128, 212, 0.12);
        }

        .size-option-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 4px;
        }

        .size-option-label {
          font-size: 14.5px;
          font-weight: 600;
        }

        .popular-chip {
          background: #0180D4;
          color: #FFFFFF;
          font-size: 10.5px;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 9999px;
          text-transform: uppercase;
        }

        .size-option-sub {
          font-size: 12.5px;
          color: rgba(255, 255, 255, 0.6);
          display: block;
        }

        /* CBM Fine-tune */
        .cbm-fine-tune-box {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 16px;
          margin-top: 6px;
        }

        .cbm-tune-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .tune-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.85);
          font-weight: 500;
        }

        .tune-val-pill {
          background: #0180D4;
          color: #FFFFFF;
          font-size: 13px;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 9999px;
        }

        .cbm-slider {
          width: 100%;
          accent-color: #0180D4;
          cursor: pointer;
        }

        .cbm-scale-hints {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.45);
          margin-top: 6px;
        }

        /* Distance Tabs */
        .distance-tabs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        @media (max-width: 600px) {
          .distance-tabs {
            grid-template-columns: 1fr;
          }
        }

        .dist-tab-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 14px 12px;
          text-align: center;
          cursor: pointer;
          color: #FFFFFF;
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: all 0.2s ease;
        }

        .dist-tab-btn:hover {
          border-color: rgba(1, 128, 212, 0.4);
        }

        .dist-tab-btn.active {
          border-color: #0180D4;
          background: rgba(1, 128, 212, 0.12);
        }

        .dist-title {
          font-size: 13px;
          font-weight: 600;
        }

        .dist-sub {
          font-size: 11px;
          color: #0180D4;
          font-weight: 500;
        }

        /* Addons */
        .addons-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        @media (max-width: 600px) {
          .addons-grid {
            grid-template-columns: 1fr;
          }
        }

        .addon-check-card {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 14px;
          cursor: pointer;
          transition: border-color 0.2s ease;
        }

        .addon-check-card:hover {
          border-color: rgba(1, 128, 212, 0.3);
        }

        .addon-check-card input[type='checkbox'] {
          margin-top: 3px;
          accent-color: #0180D4;
          width: 16px;
          height: 16px;
        }

        .addon-title {
          font-size: 13.5px;
          font-weight: 600;
          color: #FFFFFF;
          display: block;
          margin-bottom: 2px;
        }

        .addon-desc {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.55);
          line-height: 1.4;
          display: block;
        }

        /* Summary Card */
        .calc-summary-card {
          background: #0D121F;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 36px;
          box-sizing: border-box;
          position: sticky;
          top: 30px;
        }

        .summary-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #0180D4;
          background: rgba(1, 128, 212, 0.12);
          padding: 5px 12px;
          border-radius: 9999px;
          margin-bottom: 20px;
        }

        .price-display-box {
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding-bottom: 24px;
          margin-bottom: 24px;
        }

        .price-label {
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.65);
          display: block;
          margin-bottom: 8px;
        }

        .price-number-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
          margin-bottom: 6px;
        }

        .currency {
          font-size: 20px;
          font-weight: 700;
          color: #0180D4;
        }

        .amount {
          font-size: clamp(38px, 4vw, 50px);
          font-weight: 700;
          color: #FFFFFF;
          letter-spacing: -0.03em;
          line-height: 1;
        }

        .price-cbm-sub {
          display: block;
          font-size: 13px;
          color: #0180D4;
          font-weight: 500;
          margin-bottom: 4px;
        }

        .price-usd-sub {
          display: block;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.45);
        }

        .summary-breakdown {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-bottom: 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 24px;
        }

        .breakdown-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13.5px;
        }

        .breakdown-label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: rgba(255, 255, 255, 0.65);
        }

        .breakdown-value {
          color: #FFFFFF;
          font-weight: 600;
        }

        .summary-perks {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 28px;
        }

        .perk-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.85);
        }

        .summary-book-btn {
          width: 100%;
          background: #FF5000;
          color: #FFFFFF;
          border: none;
          border-radius: 9999px;
          padding: 16px 24px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 10px 24px rgba(255, 80, 0, 0.35);
          transition: background 0.2s ease, transform 0.15s ease;
        }

        .summary-book-btn:hover {
          background: #E04400;
          transform: translateY(-2px);
        }

        .calc-toast {
          margin-top: 14px;
          padding: 12px 16px;
          background: rgba(5, 150, 105, 0.15);
          border: 1px solid rgba(5, 150, 105, 0.4);
          border-radius: 10px;
          font-size: 13px;
          color: #34D399;
          display: flex;
          align-items: center;
          gap: 8px;
        }
      `}</style>
    </section>
  )
}
