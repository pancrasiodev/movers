import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const WHITE = '#FFFFFF'
const DARK = '#0D1117'
const GREY = '#F9FAFB'
const MUTED = '#6B7280'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #EBF5FB 100%)', minHeight: '100vh' }}>

      {/* ── MAIN SECTION ── */}
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '120px 32px 80px' }}>
        <div className="row g-5 align-items-start">

          {/* LEFT — heading + contact info */}
          <div className="col-lg-5">

            <div style={{
              fontSize: '11px', fontWeight: '700',
              color: MUTED, letterSpacing: '2px', marginBottom: '16px',
            }}>
              CONTACT US
            </div>

            <h1 style={{
              fontSize: '3.2rem', fontWeight: '900',
              color: DARK, letterSpacing: '-1.5px', lineHeight: 1.1,
              marginBottom: '32px',
            }}>
              Let's talk<br />about you
            </h1>

            <p style={{
              color: MUTED, fontSize: '0.95rem',
              lineHeight: 1.8, maxWidth: '340px', marginBottom: '48px',
            }}>
              Tell us about your project and we'll get back to you within one business day — usually faster.
            </p>

            {/* Email input — newsletter style */}
            <div style={{
              display: 'flex', alignItems: 'center',
              background: WHITE, border: '1px solid #e5e7eb',
              borderRadius: '10px', padding: '4px',
              gap: '8px', maxWidth: '340px', marginBottom: '60px',
            }}>
              <Mail size={15} color={MUTED} style={{ flexShrink: 0, marginLeft: '8px' }} />
              <input
                type="email"
                placeholder="Email"
                style={{
                  flex: 1, border: 'none', outline: 'none',
                  fontSize: '13px', color: DARK, background: 'transparent',
                  padding: '8px 0',
                }}
              />
              <button style={{
                background: DARK, color: WHITE,
                border: 'none', borderRadius: '7px',
                width: '36px', height: '36px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', flexShrink: 0,
              }}>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Contact details */}
            <div className="d-flex flex-column gap-4">
              <div className="d-flex align-items-center gap-3">
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: WHITE, border: '1px solid #e5e7eb',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Phone size={16} color={MUTED} />
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: MUTED, marginBottom: '2px' }}>Phone / WhatsApp</div>
                  <a href="tel:+254700000000" style={{ fontSize: '14px', fontWeight: '600', color: DARK, textDecoration: 'none' }}>
                    +254 700 000 000
                  </a>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: WHITE, border: '1px solid #e5e7eb',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Mail size={16} color={MUTED} />
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: MUTED, marginBottom: '2px' }}>Email</div>
                  <a href="mailto:hello@bluegiftdigital.com" style={{ fontSize: '14px', fontWeight: '600', color: DARK, textDecoration: 'none' }}>
                    hello@bluegiftdigital.com
                  </a>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: WHITE, border: '1px solid #e5e7eb',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <MapPin size={16} color={MUTED} />
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: MUTED, marginBottom: '2px' }}>Location</div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: DARK }}>
                    Nairobi, Kenya
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT — floating form card */}
          <div className="col-lg-7">
            <div style={{
              background: WHITE,
              borderRadius: '24px',
              padding: '48px',
              boxShadow: '0 8px 48px rgba(0,0,0,0.08)',
            }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
                  <h3 style={{ fontWeight: '900', fontSize: '1.4rem', color: DARK, marginBottom: '12px' }}>
                    Message Sent!
                  </h3>
                  <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.8 }}>
                    Got it — we'll be in touch within one business day. If it's urgent, reach us on WhatsApp.
                  </p>
                  <button onClick={() => setSubmitted(false)} style={{
                    marginTop: '24px', background: BLUE, color: WHITE,
                    border: 'none', borderRadius: '40px', padding: '10px 24px',
                    fontWeight: '700', fontSize: '14px', cursor: 'pointer',
                  }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 style={{
                    fontSize: '1.8rem', fontWeight: '900',
                    color: DARK, letterSpacing: '-0.5px', marginBottom: '32px',
                  }}>
                    Send us a Message
                  </h2>

                  <div className="d-flex flex-column gap-4">

                    {/* Full Name */}
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: DARK, marginBottom: '8px', display: 'block' }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="John Kamau"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        style={{
                          width: '100%', border: 'none',
                          borderBottom: '1.5px solid #e5e7eb',
                          padding: '8px 0', fontSize: '14px',
                          color: DARK, outline: 'none',
                          background: 'transparent',
                          transition: 'border-color 0.2s',
                        }}
                        onFocus={e => e.target.style.borderColor = BLUE}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: DARK, marginBottom: '8px', display: 'block' }}>
                        E-Mail *
                      </label>
                      <input
                        type="email"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        style={{
                          width: '100%', border: 'none',
                          borderBottom: '1.5px solid #e5e7eb',
                          padding: '8px 0', fontSize: '14px',
                          color: DARK, outline: 'none',
                          background: 'transparent',
                          transition: 'border-color 0.2s',
                        }}
                        onFocus={e => e.target.style.borderColor = BLUE}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                      />
                    </div>

                    {/* Subject dropdown */}
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: DARK, marginBottom: '8px', display: 'block' }}>
                        Subject *
                      </label>
                      <div style={{ position: 'relative' }}>
                        <select
                          value={formData.subject}
                          onChange={e => setFormData({ ...formData, subject: e.target.value })}
                          style={{
                            width: '100%', border: 'none',
                            borderBottom: '1.5px solid #e5e7eb',
                            padding: '8px 0', fontSize: '14px',
                            color: formData.subject ? DARK : MUTED,
                            outline: 'none', background: 'transparent',
                            appearance: 'none', cursor: 'pointer',
                            transition: 'border-color 0.2s',
                          }}
                          onFocus={e => e.target.style.borderColor = BLUE}
                          onBlur={e => e.target.style.borderColor = '#e5e7eb'}>
                          <option value="">Select a service...</option>
                          <option>Website Design</option>
                          <option>Web Development</option>
                          <option>Custom Software</option>
                          <option>SEO</option>
                          <option>Digital Marketing</option>
                          <option>AI Automation</option>
                          <option>Hosting & Maintenance</option>
                          <option>Not Sure Yet</option>
                        </select>
                        <div style={{
                          position: 'absolute', right: '0', top: '50%',
                          transform: 'translateY(-50%)', pointerEvents: 'none',
                        }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={MUTED} strokeWidth="2">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: DARK, marginBottom: '8px', display: 'block' }}>
                        Your message here *
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tell us about your project..."
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        style={{
                          width: '100%', border: 'none',
                          borderBottom: '1.5px solid #e5e7eb',
                          padding: '8px 0', fontSize: '14px',
                          color: DARK, outline: 'none',
                          background: 'transparent', resize: 'none',
                          lineHeight: 1.7, transition: 'border-color 0.2s',
                          fontFamily: 'inherit',
                        }}
                        onFocus={e => e.target.style.borderColor = BLUE}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                      />
                    </div>

                    {/* Submit */}
                    <div className="d-flex justify-content-end">
                      <button
                        onClick={handleSubmit}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: '8px',
                          background: DARK, color: WHITE,
                          border: 'none', borderRadius: '40px',
                          padding: '12px 28px', fontWeight: '700',
                          fontSize: '15px', cursor: 'pointer',
                          transition: 'opacity 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                        Send <ArrowRight size={16} />
                      </button>
                    </div>

                  </div>
                </>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* ── BOTTOM CONTACT BAR ── */}
      <div style={{
        background: WHITE,
        borderTop: '1px solid #f0f0f0',
        padding: '32px',
      }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
          <div className="row g-4 justify-content-between align-items-center">
            {[
              { icon: <Phone size={16} color={BLUE} />, label: '+254 700 000 000', href: 'tel:+254700000000' },
              { icon: <Mail size={16} color={BLUE} />, label: 'hello@bluegiftdigital.com', href: 'mailto:hello@bluegiftdigital.com' },
              { icon: <MapPin size={16} color={BLUE} />, label: 'Nairobi, Kenya — Serving clients globally', href: null },
            ].map(({ icon, label, href }, i) => (
              <div className="col-md-4" key={i}>
                <div className="d-flex align-items-center gap-3">
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: '#EFF6FF', border: '1px solid #BFDBFE',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    {icon}
                  </div>
                  {href ? (
                    <a href={href} style={{ fontSize: '14px', fontWeight: '600', color: DARK, textDecoration: 'none' }}>
                      {label}
                    </a>
                  ) : (
                    <span style={{ fontSize: '14px', fontWeight: '600', color: DARK }}>{label}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}