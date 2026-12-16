'use client'
import React, { useState } from 'react'

export default function PreFooterSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: 'Residential House Moving',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitted(true)

    try {
      const emailPayload = {
        type: 'Pre-Footer Direct Inquiry',
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        service: formData.service || 'Relocation Services',
        estimatedCost: 'Costing per CBM (Determined after survey, video sharing, or phone walkthrough)',
        message: formData.message,
      }

      let dispatched = false
      try {
        const res = await fetch('/api/send-email.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(emailPayload),
        })
        const data = await res.json().catch(() => null)
        if (res.ok && data && data.success) dispatched = true
      } catch (e) {}

      if (!dispatched) {
        try {
          const res = await fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(emailPayload),
          })
          const data = await res.json().catch(() => null)
          if (res.ok && data && data.success) dispatched = true
        } catch (e) {}
      }
    } catch {
      // Non-blocking fallback
    }

    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section className="cardfly-conversation-section" id="prefooter">
      <div className="cardfly-conversation-container">
        <div className="conversation-bento-grid">
          {/* ── Left Card: START A CONVERSATION + Direct Contact Info ── */}
          <div className="conversation-left-card">
            <h2 className="conversation-heading">Connect with Top Movers in Nairobi</h2>

            <div className="conversation-contact-list">
              <div className="contact-item">
                <span className="contact-item-label">Phone Call</span>
                <a href="tel:+254728159980" className="contact-item-value">
                  +254 728 159 980
                </a>
              </div>

              <div className="contact-item">
                <span className="contact-item-label">Email</span>
                <a href="mailto:info@magicmoving.co.ke" className="contact-item-value">
                  info@magicmoving.co.ke
                </a>
              </div>

              <div className="contact-item">
                <span className="contact-item-label">Location</span>
                <span className="contact-item-value">
                  Community Center, Opp. Quickmart, Bumbani Rd, Nairobi
                </span>
              </div>
            </div>
          </div>

          {/* ── Right Card: Interactive Quote / Contact Form ── */}
          <div className="conversation-right-card">
            <form onSubmit={handleSubmit} className="conversation-form">
              {/* Row 1: Full Name */}
              <div className="form-field-group">
                <label htmlFor="prefooter-fullName" className="form-label">
                  FULL NAME
                </label>
                <input
                  id="prefooter-fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              {/* Row 2: Email Address & Phone */}
              <div className="form-two-col-row">
                <div className="form-field-group">
                  <label htmlFor="prefooter-email" className="form-label">
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="prefooter-email"
                    name="email"
                    type="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-field-group">
                  <label htmlFor="prefooter-phone" className="form-label">
                    PHONE
                  </label>
                  <input
                    id="prefooter-phone"
                    name="phone"
                    type="tel"
                    placeholder="07XX-XXX-XXX"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>

              {/* Row 3: Required Service */}
              <div className="form-field-group">
                <label htmlFor="prefooter-service" className="form-label">
                  REQUIRED SERVICE
                </label>
                <div className="select-wrap">
                  <select
                    id="prefooter-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="Residential House Moving">Residential House Moving</option>
                    <option value="Office & Business Relocation">Office &amp; Business Relocation</option>
                    <option value="Long-Distance & Inter-County Moving">Long-Distance &amp; Inter-County Moving</option>
                    <option value="Cross-Border & Overseas Moves">Cross-Border &amp; Overseas Moves</option>
                    <option value="Commercial Fleet Haulage">Commercial Fleet Haulage</option>
                    <option value="Secure Storage & Custom Crating">Secure Storage &amp; Custom Crating</option>
                  </select>
                  <span className="select-chevron" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Row 4: Messages */}
              <div className="form-field-group">
                <label htmlFor="prefooter-message" className="form-label">
                  MESSAGES
                </label>
                <textarea
                  id="prefooter-message"
                  name="message"
                  rows={4}
                  placeholder="Type a message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                />
              </div>

              {/* Submit Button */}
              <div className="form-submit-row">
                <button type="submit" className="submit-request-btn">
                  {submitted ? 'Request Sent ✓' : 'Submit Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cardfly-conversation-section {
          width: 100%;
          background: #EAF3FC;
          padding: 20px 24px 80px;
          box-sizing: border-box;
        }

        .cardfly-conversation-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
        }

        .conversation-bento-grid {
          display: grid;
          grid-template-columns: 0.78fr 1.22fr;
          gap: 24px;
          align-items: stretch;
        }

        /* ── Left Card ── */
        .conversation-left-card {
          background: #D6E8FA;
          border-radius: 26px;
          padding: 44px 38px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 540px;
        }

        .conversation-heading {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(2.6rem, 3.8vw, 52px);
          font-weight: 400;
          line-height: 1.04;
          letter-spacing: -1.25px;
          text-transform: uppercase;
          color: #072042;
          margin: 0;
        }

        .conversation-contact-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-top: auto;
        }

        .contact-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .contact-item-label {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: #4A6587;
        }

        .contact-item-value {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 17px;
          font-weight: 600;
          color: #072042;
          text-decoration: none;
          line-height: 1.4;
        }

        /* ── Right Card (Form) ── */
        .conversation-right-card {
          background: #D6E8FA;
          border-radius: 26px;
          padding: 48px 46px;
          box-sizing: border-box;
        }

        .conversation-form {
          display: flex;
          flex-direction: column;
          gap: 26px;
        }

        .form-two-col-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
        }

        .form-field-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .form-label {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #072042;
        }

        .form-input,
        .form-select,
        .form-textarea {
          width: 100%;
          background: rgba(255, 255, 255, 0.48);
          border: 1.5px solid rgba(7, 32, 66, 0.2);
          border-radius: 16px;
          padding: 18px 22px;
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 15.5px;
          color: #072042;
          box-sizing: border-box;
          outline: none;
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: #3B587A;
        }

        .form-input:focus,
        .form-select:focus,
        .form-textarea:focus {
          border-color: #0180D4;
          background: rgba(255, 255, 255, 0.78);
        }

        .select-wrap {
          position: relative;
          width: 100%;
        }

        .form-select {
          appearance: none;
          -webkit-appearance: none;
          padding-right: 44px;
          cursor: pointer;
        }

        .select-chevron {
          position: absolute;
          right: 18px;
          top: 50%;
          transform: translateY(-50%);
          color: #4A6587;
          pointer-events: none;
          display: inline-flex;
        }

        .form-textarea {
          resize: vertical;
          min-height: 120px;
        }

        .form-submit-row {
          margin-top: 4px;
        }

        .submit-request-btn {
          background: #072042;
          color: #FFFFFF;
          border: none;
          border-radius: 9999px;
          padding: 17px 34px;
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 15.5px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.22s ease, transform 0.22s ease;
        }

        .submit-request-btn:hover {
          background: #0180D4;
          transform: translateY(-2px);
        }

        @media (max-width: 960px) {
          .conversation-bento-grid {
            grid-template-columns: 1fr;
          }

          .conversation-left-card {
            min-height: 340px;
            gap: 36px;
          }
        }

        @media (max-width: 640px) {
          .cardfly-conversation-section {
            padding: 16px 16px 56px;
          }

          .conversation-left-card,
          .conversation-right-card {
            padding: 28px 22px;
            border-radius: 20px;
          }

          .form-two-col-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
