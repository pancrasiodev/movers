'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import {
  ChevronDown,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Clock,
  Sparkles,
} from 'lucide-react'

export default function ContactPage() {
  // Form State
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [industry, setIndustry] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [message, setMessage] = useState('')

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const msg = [
      `*NEW INQUIRY - MAGIC MOVERS*`,
      `---------------------------------`,
      `👤 *Name:* ${fullName}`,
      `📞 *Phone:* ${phone}`,
      `✉️ *Email:* ${email}`,
      service ? `📦 *Service:* ${service}` : null,
      city ? `📍 *Location:* ${city} ${state} ${zipCode}` : null,
      message ? `💬 *Message:* ${message}` : null,
      `---------------------------------`,
      `_Sent via Magic Movers Contact Form_`,
    ]
      .filter(Boolean)
      .join('\n')

    const waUrl = `https://wa.me/254728159980?text=${encodeURIComponent(msg)}`
    setWhatsappUrl(waUrl)

    // 1. Send email directly to verified Resend / cPanel mail dispatch handler
    try {
      const payload = {
        type: 'Contact Inquiry',
        fullName,
        email,
        phone,
        service: industry || 'General Relocation',
        message: `Location: ${city} ${state} ${zipCode}\n\nMessage:\n${message}`,
      }

      let dispatched = false
      try {
        const res = await fetch('/api/send-email.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        const data = await res.json().catch(() => null)
        if (res.ok && data && data.success) dispatched = true
      } catch (e) {}

      if (!dispatched) {
        try {
          const res = await fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })
          const data = await res.json().catch(() => null)
          if (res.ok && data && data.success) dispatched = true
        } catch (e) {}
      }
    } catch (err) {
      console.warn('Email dispatch warning (handled):', err)
    }

    setLoading(false)
    setSubmitted(true)

    // 2. Direct WhatsApp Lead Dispatch
    if (typeof window !== 'undefined') {
      window.open(waUrl, '_blank')
    }
  }

  return (
    <div className="contact-page-root">
      {/* ── 1. FULL-WIDTH EDGE-TO-EDGE HERO BANNER ── */}
      <section className="contact-hero-banner">
        <div className="hero-image-bg" />
        <div className="hero-overlay-shade" />

        <div className="hero-inner-box">
          <div className="hero-text-content">
            <span className="hero-eyebrow-badge">Contact Magic Movers</span>
            <h1 className="hero-headline-title">How can we help?</h1>
            <p className="hero-sub-description">
              Get in touch with our moving consultants. Whether you&apos;re planning a residential house move, corporate office relocation, or need secure storage in Kenya, our team is ready to assist.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. AFTER HERO FORM SECTION (media_1792006988264_e8effd1e.png) ── */}
      <section className="contact-form-section">
        <div className="contact-form-card">
          {/* Red/Orange Center Pill */}
          <div className="form-center-badge-wrap">
            <span className="form-pill-badge">Contact Us</span>
          </div>

          {/* Section Headline */}
          <h2 className="form-section-title">
            Need help? Share your info and<br className="d-none d-md-block" /> we’ll be in touch.
          </h2>

          {submitted ? (
            <div className="form-success-box">
              <div className="success-icon-wrap">
                <CheckCircle2 size={46} color="#10B981" />
              </div>
              <h3 className="success-title">Message Received!</h3>
              <p className="success-desc">
                Thank you, <strong>{fullName || 'valued partner'}</strong>. Our specialized logistics desk has received your request and will follow up with you immediately.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '16px' }}>
                <a
                  href={whatsappUrl || 'https://wa.me/254728159980'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-chat"
                  style={{
                    backgroundColor: '#25D366',
                    color: '#FFFFFF',
                    padding: '12px 24px',
                    borderRadius: '9999px',
                    fontWeight: 700,
                    fontSize: '14px',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 8px 24px rgba(37, 211, 102, 0.4)',
                  }}
                >
                  <span>💬 Chat with Dispatch on WhatsApp (0728 159 980)</span>
                  <ArrowUpRight size={16} />
                </a>
                <button
                  type="button"
                  className="btn-submit-another"
                  onClick={() => {
                    setSubmitted(false)
                    setFullName('')
                    setEmail('')
                    setPhone('')
                    setCity('')
                    setState('')
                    setZipCode('')
                    setMessage('')
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-inquiry-form">
              {/* Row 1: Full name + Email */}
              <div className="form-row-two-col">
                <div className="form-group">
                  <label className="form-label">
                    Full name<span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Email<span className="req-star">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="form-input"
                  />
                </div>
              </div>

              {/* Row 2: Phone + Industry */}
              <div className="form-row-two-col">
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Industry<span className="req-star">*</span>
                  </label>
                  <div className="select-wrapper">
                    <select
                      required
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="form-select"
                    >
                      <option value="" disabled>
                        Select an industry
                      </option>
                      <option value="Logistics & Freight Forwarding">Logistics & Freight Forwarding</option>
                      <option value="Manufacturing & Industrial">Manufacturing & Industrial</option>
                      <option value="E-Commerce & Global Retail">E-Commerce & Global Retail</option>
                      <option value="Automotive & Heavy Vehicles">Automotive & Heavy Vehicles</option>
                      <option value="Healthcare & Pharmaceuticals">Healthcare & Pharmaceuticals</option>
                      <option value="Electronics & Technology">Electronics & Technology</option>
                      <option value="Food & Cold Chain Storage">Food & Cold Chain Storage</option>
                      <option value="General Commercial">General Commercial Cargo</option>
                    </select>
                    <ChevronDown size={16} className="select-chevron" />
                  </div>
                </div>
              </div>

              {/* Row 3: City + State + Zip (code) */}
              <div className="form-row-three-col">
                <div className="form-group">
                  <label className="form-label">
                    City<span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter city"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    State<span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="Enter state"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Zip (code)<span className="req-star">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="Enter zip code"
                    className="form-input"
                  />
                </div>
              </div>

              {/* Row 4: Full name (Message textarea as per screenshot) */}
              <div className="form-group full-width">
                <label className="form-label">
                  Message<span className="req-star">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter your message"
                  className="form-textarea"
                />
              </div>

              {/* Center Submit Button */}
              <div className="form-submit-wrap">
                <button
                  type="submit"
                  disabled={loading}
                  className="form-submit-btn"
                >
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* ── 3. QUICK CONTACT DETAILS & REGIONAL HUBS ── */}
      <section className="contact-details-bar">
        <div className="details-container">
          <div className="details-card">
            <div className="details-icon-box">
              <Phone size={22} color="#0180D4" />
            </div>
            <div>
              <span className="details-label">Direct Moving Desk</span>
              <a href="tel:0728159980" className="details-val" style={{ textDecoration: 'none', color: 'inherit' }}>
                +254 728 159 980
              </a>
            </div>
          </div>

          <div className="details-card">
            <div className="details-icon-box">
              <Mail size={22} color="#0180D4" />
            </div>
            <div>
              <span className="details-label">Moving Quotes</span>
              <a href="mailto:info@magicmoving.co.ke" className="details-val" style={{ textDecoration: 'none', color: 'inherit' }}>
                info@magicmoving.co.ke
              </a>
            </div>
          </div>

          <div className="details-card">
            <div className="details-icon-box">
              <Clock size={22} color="#0180D4" />
            </div>
            <div>
              <span className="details-label">Operations Hours</span>
              <p className="details-val">Mon – Sat: 07:00 AM – 06:00 PM</p>
            </div>
          </div>

          <div className="details-card">
            <div className="details-icon-box">
              <MapPin size={22} color="#0180D4" />
            </div>
            <div>
              <span className="details-label">HQ &amp; Training Campus</span>
              <p className="details-val">Community Center, Opp. Quickmart, Bumbani Rd, Nairobi</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STYLES ── */}
      <style jsx global>{`
        .contact-page-root,
        .contact-page-root button,
        .contact-page-root input,
        .contact-page-root select,
        .contact-page-root textarea,
        .contact-page-root h1,
        .contact-page-root h2,
        .contact-page-root h3,
        .contact-page-root h4,
        .contact-page-root p,
        .contact-page-root span {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;
        }
      `}</style>

      <style jsx>{`
        .contact-page-root {
          background-color: #F8FAFC;
          min-height: 100vh;
          color: #0D1117;
          padding-bottom: 80px;
        }

        /* ── 1. Full-Width Edge-to-Edge Hero Banner (Matching FAQ Page) ── */
        .contact-hero-banner {
          width: 100vw;
          margin-left: calc(-50vw + 50%);
          margin-right: calc(-50vw + 50%);
          max-width: 100% !important;
          min-height: 440px;
          position: relative;
          background-color: #000000;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 150px 0 76px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .hero-image-bg {
          position: absolute;
          inset: 0;
          background-image: url('/images/contact-support-hero.webp');
          background-size: cover;
          background-position: center;
          z-index: 1;
          opacity: 0.52;
        }

        .hero-overlay-shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.72) 0%,
            rgba(0, 0, 0, 0.85) 60%,
            rgba(0, 0, 0, 0.95) 100%
          );
          z-index: 2;
        }

        .hero-inner-box {
          position: relative;
          z-index: 5;
          max-width: 1240px;
          width: 100%;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .hero-text-content {
          max-width: 760px;
        }

        .hero-eyebrow-badge {
          display: inline-block;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #FFFFFF;
          font-size: 13px;
          font-weight: 600;
          padding: 6px 18px;
          border-radius: 9999px;
          margin-bottom: 18px;
          letter-spacing: 0.02em;
        }

        .hero-headline-title {
          font-size: clamp(34px, 4.4vw, 54px);
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.14;
          letter-spacing: -0.03em;
          margin: 0 0 16px;
        }

        .hero-sub-description {
          font-size: clamp(15px, 1.15vw, 17px);
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.82);
          margin: 0;
          max-width: 680px;
        }

        /* ── 2. AFTER HERO FORM SECTION ── */
        .contact-form-section {
          padding: 64px 20px 40px;
          width: 100%;
          box-sizing: border-box;
        }

        .contact-form-card {
          max-width: 980px;
          margin: 0 auto;
          background: #FFFFFF;
          border-radius: 28px;
          box-shadow: 0 10px 36px -10px rgba(0, 0, 0, 0.05);
          padding: 56px 64px 64px;
          box-sizing: border-box;
          border: 1px solid rgba(0, 0, 0, 0.04);
        }

        .form-center-badge-wrap {
          display: flex;
          justify-content: center;
          margin-bottom: 18px;
        }

        .form-pill-badge {
          background: #0180D4;
          color: #FFFFFF;
          font-size: 13px;
          font-weight: 700;
          padding: 6px 22px;
          border-radius: 9999px;
          letter-spacing: 0.01em;
          display: inline-block;
        }

        .form-section-title {
          font-size: clamp(28px, 3.4vw, 40px);
          font-weight: 700;
          color: #0D1117;
          text-align: center;
          line-height: 1.25;
          letter-spacing: -0.025em;
          margin: 0 0 44px 0;
        }

        .contact-inquiry-form {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .form-row-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .form-row-three-col {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group.full-width {
          width: 100%;
        }

        .form-label {
          font-size: 14px;
          font-weight: 600;
          color: #0D1117;
          letter-spacing: -0.01em;
        }

        .req-star {
          color: #0180D4;
          margin-left: 2px;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          background: #FFFFFF;
          border: 1px solid #E5E7EB;
          border-radius: 12px;
          padding: 14px 18px;
          font-size: 14.5px;
          color: #0D1117;
          box-sizing: border-box;
          font-family: inherit;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: #9CA3AF;
        }

        .form-input:focus,
        .form-textarea:focus,
        .form-select:focus {
          border-color: #0180D4;
          box-shadow: 0 0 0 3px rgba(1, 128, 212, 0.12);
          outline: none;
        }

        .form-textarea {
          resize: vertical;
          min-height: 130px;
        }

        .select-wrapper {
          position: relative;
          width: 100%;
        }

        .form-select {
          width: 100%;
          background: #FFFFFF;
          border: 1px solid #E5E7EB;
          border-radius: 12px;
          padding: 14px 44px 14px 18px;
          font-size: 14.5px;
          color: #0D1117;
          box-sizing: border-box;
          font-family: inherit;
          appearance: none;
          cursor: pointer;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .form-select:invalid,
        .form-select option[value=""] {
          color: #9CA3AF;
        }

        .select-chevron {
          position: absolute;
          right: 18px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          color: #6B7280;
        }

        /* Submit Button */
        .form-submit-wrap {
          display: flex;
          justify-content: center;
          margin-top: 14px;
        }

        .form-submit-btn {
          background: #0180D4;
          color: #FFFFFF;
          border: none;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          padding: 15px 76px;
          cursor: pointer;
          box-sizing: border-box;
          transition: all 0.2s ease;
          letter-spacing: -0.01em;
        }

        .form-submit-btn:hover {
          background: #026bb3;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(1, 128, 212, 0.25);
        }

        .form-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        /* Success State */
        .form-success-box {
          text-align: center;
          padding: 48px 24px;
        }

        .success-icon-wrap {
          margin-bottom: 20px;
        }

        .success-title {
          font-size: 26px;
          font-weight: 700;
          color: #0D1117;
          margin-bottom: 12px;
        }

        .success-desc {
          font-size: 15px;
          color: #4B5563;
          max-width: 520px;
          margin: 0 auto 28px;
          line-height: 1.6;
        }

        .btn-submit-another {
          background: #0D1117;
          color: #FFFFFF;
          border: none;
          border-radius: 10px;
          padding: 12px 28px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-submit-another:hover {
          background: #0180D4;
        }

        /* ── 3. QUICK DETAILS BAR ── */
        .contact-details-bar {
          max-width: 1280px;
          margin: 20px auto 0;
          padding: 0 20px;
          box-sizing: border-box;
        }

        .details-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
        }

        .details-card {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 24px 22px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          border: 1px solid rgba(0, 0, 0, 0.04);
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.02);
        }

        .details-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(1, 128, 212, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .details-label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          color: #6B7280;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 4px;
        }

        .details-val {
          font-size: 14.5px;
          font-weight: 600;
          color: #0D1117;
          margin: 0;
          line-height: 1.4;
        }

        /* Responsive Adjustments */
        @media (max-width: 991px) {
          .contact-hero-banner {
            padding: 120px 0 60px;
            min-height: 380px;
          }

          .contact-form-card {
            padding: 40px 28px;
          }

          .form-row-two-col,
          .form-row-three-col {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .form-submit-btn {
            width: 100%;
            padding: 14px;
          }
        }
      `}</style>
    </div>
  )
}
