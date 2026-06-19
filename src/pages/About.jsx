import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Phone, Clock, Gift, CheckCircle, CalendarDays } from 'lucide-react'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const WHITE = '#FFFFFF'
const DARK = '#0D1117'
const GREY = '#F9FAFB'
const MUTED = '#6B7280'

const testimonials = [
  { quote: "We came to Bluegift with a rough idea and they turned it into something we're genuinely proud to show clients. The process was smooth and they actually explained what they were doing along the way.", name: "Client Name", title: "Director, AIRMUJ" },
  { quote: "Our website traffic has more than doubled since Bluegift took over our SEO. They set realistic expectations from the start, which I appreciated. No empty promises.", name: "Client Name", title: "CEO, Tabaarak ICT Solutions" },
  { quote: "What stands out is they understand the market. They didn't give us a template built for someone else's audience. Everything felt relevant and appropriate for our customers.", name: "Client Name", title: "Manager, Eye Solutions" },
  { quote: "Complexity doesn't slow them down. Multi-country deployment, custom integrations — they handled everything professionally and delivered on time.", name: "Client Name", title: "Director, CJ Smart Finance" },
]

export default function About() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const prev = () => setActiveTestimonial(i => i === 0 ? testimonials.length - 1 : i - 1)
  const next = () => setActiveTestimonial(i => i === testimonials.length - 1 ? 0 : i + 1)

  return (
    <div style={{ background: WHITE }}>

      {/* ── HERO SECTION ── */}
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '120px 32px 60px' }}>

        {/* Top — title left, text right */}
        <div className="row align-items-start mb-5">
          <div className="col-lg-4">
            <h1 style={{
              fontSize: '3rem', fontWeight: '900',
              color: DARK, letterSpacing: '-1.5px', lineHeight: 1.1,
            }}>About Us</h1>
          </div>
          <div className="col-lg-8 d-flex align-items-center">
            <p style={{ color: MUTED, fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '540px' }}>
              We are committed to creating fast, beautiful, and results-driven digital experiences where businesses can grow, rank higher, and compete globally — regardless of their size or location.
            </p>
          </div>
        </div>

        {/* Full width image */}
        <div style={{
          borderRadius: '20px', overflow: 'hidden',
          height: '420px',
          background: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: '80px',
        }}>
          <div style={{ textAlign: 'center', color: 'rgba(37,99,235,0.4)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🖼️</div>
            <div style={{ fontWeight: '600', fontSize: '14px' }}>Team / Office Photo</div>
          </div>
        </div>

        {/* Stats row */}
        <div className="row g-4 mb-5" style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '60px' }}>
          {[
            ['50+', 'Projects delivered globally'],
            ['8+', 'Countries served'],
            ['98%', 'Client satisfaction rate'],
            ['6+', 'Years of experience'],
          ].map(([num, label]) => (
            <div className="col-md-3 col-6" key={label}>
              <div style={{
                fontSize: '3rem', fontWeight: '900',
                color: DARK, letterSpacing: '-2px', lineHeight: 1,
                marginBottom: '8px',
              }}>{num}</div>
              <div style={{ fontSize: '0.85rem', color: MUTED }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Vision & Mission split */}
        <div className="row g-5 mb-5">
          <div className="col-lg-5">
            <h2 style={{
              fontSize: '2.2rem', fontWeight: '900',
              color: DARK, letterSpacing: '-1px', lineHeight: 1.2,
            }}>
              Empowering Global Digital Growth
            </h2>
          </div>
          <div className="col-lg-7">
            <div className="mb-4">
              <div style={{
                fontSize: '11px', fontWeight: '700',
                color: BLUE, letterSpacing: '2px', marginBottom: '8px',
              }}>OUR VISION</div>
              <p style={{ color: MUTED, fontSize: '0.88rem', lineHeight: 1.8, margin: 0 }}>
                To be the leading digital agency for growing businesses in Africa and beyond — providing accessible, results-driven, and innovative digital solutions for every business.
              </p>
            </div>
            <div style={{ height: '1px', background: '#f0f0f0', margin: '20px 0' }} />
            <div>
              <div style={{
                fontSize: '11px', fontWeight: '700',
                color: BLUE, letterSpacing: '2px', marginBottom: '8px',
              }}>OUR MISSION</div>
              <p style={{ color: MUTED, fontSize: '0.88rem', lineHeight: 1.8, margin: 0 }}>
                To help businesses across Kenya, Africa, and beyond build fast, rank higher, and grow online through world-class website design, software development, SEO, and digital marketing — delivered by a team that genuinely cares about your results.
              </p>
            </div>
          </div>
        </div>

        {/* Second full width image */}
        <div style={{
          borderRadius: '20px', overflow: 'hidden',
          height: '380px',
          background: 'linear-gradient(135deg, #F0FDF4 0%, #BBF7D0 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ textAlign: 'center', color: 'rgba(22,163,74,0.4)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🖼️</div>
            <div style={{ fontWeight: '600', fontSize: '14px' }}>Office / Work Photo</div>
          </div>
        </div>

      </div>

      {/* ── TEAM ── */}
      <div style={{ background: GREY, padding: '80px 0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px' }}>

          <div className="d-flex align-items-start justify-content-between mb-5 flex-wrap gap-3">
            <div>
              <h2 style={{
                fontSize: '2rem', fontWeight: '900',
                color: DARK, letterSpacing: '-1px', lineHeight: 1.2, marginBottom: '12px',
              }}>
                Work with World-Class Team
              </h2>
              <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.7, maxWidth: '440px' }}>
                We're a world-class team of digital builders — experienced professionals passionate about creating impactful online solutions.
              </p>
            </div>
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              color: DARK, fontSize: '14px', fontWeight: '600',
              textDecoration: 'none',
            }}>
              Work with us <ArrowRight size={14} />
            </Link>
          </div>

          <div className="row g-4">
            {[
              { name: 'Kefas Pancrasio', role: 'Founder & Digital Strategy Manager', bg: ['#DBEAFE', '#BFDBFE'] },
              { name: 'Team Member', role: 'Lead Web Developer', bg: ['#F0FDF4', '#BBF7D0'] },
              { name: 'Team Member', role: 'SEO & Content Strategist', bg: ['#FFF7ED', '#FED7AA'] },
              { name: 'Team Member', role: 'UI/UX Designer', bg: ['#F5F3FF', '#DDD6FE'] },
            ].map(({ name, role, bg }, i) => (
              <div className="col-md-3 col-6" key={i}>
                <div style={{
                  background: WHITE, borderRadius: '16px',
                  overflow: 'hidden', border: '1px solid #f0f0f0',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                  <div style={{
                    height: '220px',
                    background: `linear-gradient(135deg, ${bg[0]} 0%, ${bg[1]} 100%)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '48px',
                  }}>👤</div>
                  <div style={{ padding: '16px' }}>
                    <div style={{ fontWeight: '700', fontSize: '0.9rem', color: DARK, marginBottom: '4px' }}>{name}</div>
                    <div style={{ fontSize: '0.78rem', color: MUTED }}>{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ── TESTIMONIALS ── */}
      <div style={{ background: WHITE, padding: '80px 0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px' }}>

          {/* Header row */}
          <div className="row align-items-start mb-5">
            <div className="col-lg-4">
              <div className="d-inline-flex align-items-center gap-2 mb-3" style={{
                background: '#EFF6FF', borderRadius: '20px',
                padding: '6px 16px', border: '1px solid #BFDBFE',
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
                <span style={{ fontSize: '12px', fontWeight: '600', color: BLUE }}>Testimonials</span>
              </div>
              <h2 style={{
                fontSize: '2rem', fontWeight: '900',
                color: DARK, letterSpacing: '-1px', lineHeight: 1.2,
              }}>
                Trusted by Businesses Like Yours
              </h2>
            </div>
            <div className="col-lg-6 d-flex align-items-center">
              <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.8, maxWidth: '380px' }}>
                Our clients' success stories speak for themselves — real feedback, real impact, real partnerships.
              </p>
            </div>
            {/* Arrows */}
            <div className="col-lg-2 d-flex align-items-center justify-content-end gap-2">
              <button onClick={prev} style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: WHITE, border: '1.5px solid #e5e7eb',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = GREY; e.currentTarget.style.borderColor = DARK }}
                onMouseLeave={e => { e.currentTarget.style.background = WHITE; e.currentTarget.style.borderColor = '#e5e7eb' }}>
                <ChevronLeft size={18} color={DARK} />
              </button>
              <button onClick={next} style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: BLUE, border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'opacity 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                <ChevronRight size={18} color={WHITE} />
              </button>
            </div>
          </div>

          {/* Testimonial cards — show 3 at a time */}
          <div className="row g-4">
            {[0, 1, 2].map(offset => {
              const index = (activeTestimonial + offset) % testimonials.length
              const t = testimonials[index]
              return (
                <div className="col-md-4" key={offset}>
                  <div style={{
                    background: GREY, borderRadius: '16px',
                    padding: '32px', height: '100%',
                    border: '1px solid #f0f0f0',
                    opacity: offset === 0 ? 1 : offset === 1 ? 0.85 : 0.6,
                    transition: 'opacity 0.3s',
                  }}>
                    <div style={{ color: BLUE, fontSize: '2.5rem', lineHeight: 1, marginBottom: '16px' }}>"</div>
                    <p style={{ color: MUTED, fontSize: '0.88rem', lineHeight: 1.8, marginBottom: '24px' }}>
                      {t.quote}
                    </p>
                    <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '16px' }}>
                      <div style={{ fontWeight: '700', fontSize: '14px', color: DARK }}>{t.name}</div>
                      <div style={{ fontSize: '12px', color: MUTED, marginTop: '2px' }}>{t.title}</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </div>

{/* ── LEAD CAPTURE + CTA ── */}
<div style={{
  background: 'linear-gradient(135deg, #0D1117 0%, #1e3a5f 60%, #2563EB 100%)',
  padding: '80px 0',
  position: 'relative',
  overflow: 'hidden',
}}>

  {/* dot texture */}
  <div aria-hidden="true" style={{
    position: 'absolute', inset: 0,
    opacity: 0.05,
    backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
    backgroundSize: '24px 24px',
    pointerEvents: 'none',
  }} />

  {/* Inner white card — 1160px */}
  <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 1 }}>
    <div style={{
      background: WHITE,
      borderRadius: '24px',
      overflow: 'hidden',
    }}>
      <div className="row g-0">

        {/* LEFT — form */}
        <div className="col-lg-6" style={{ padding: '52px 48px', borderRight: '1px solid #f0f0f0' }}>

          <div className="d-inline-flex align-items-center gap-2 mb-4" style={{
            background: '#EFF6FF', borderRadius: '20px',
            padding: '6px 16px', border: '1px solid #BFDBFE',
          }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: ORANGE, display: 'inline-block' }} />
            <span style={{ fontSize: '12px', fontWeight: '600', color: BLUE }}>GET STARTED</span>
          </div>

          <h2 style={{
            fontSize: '2.4rem', fontWeight: '900',
            color: DARK, letterSpacing: '-1px',
            lineHeight: 1.1, marginBottom: '12px',
          }}>
            Ready To Start?
          </h2>
          <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '32px' }}>
            Let's discuss how we can bring your vision to life.
          </p>

          <p style={{ color: DARK, fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>
            Book a 30-minute call to discuss your project
          </p>
          <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '28px' }}>
            No sales pitch, just a technical discussion about your requirements, timeline, and how we can help you succeed.
          </p>

          <div className="row g-3">
            <div className="col-12">
              <input type="text" className="form-control" placeholder="Your Name *" style={{
                borderRadius: '10px', padding: '12px 16px', fontSize: '14px',
              }} />
            </div>
            <div className="col-12">
              <input type="email" className="form-control" placeholder="Email Address *" style={{
                borderRadius: '10px', padding: '12px 16px', fontSize: '14px',
              }} />
            </div>
            <div className="col-12">
              <input type="tel" className="form-control" placeholder="Phone / WhatsApp" style={{
                borderRadius: '10px', padding: '12px 16px', fontSize: '14px',
              }} />
            </div>
            <div className="col-12">
              <select className="form-select" style={{
                borderRadius: '10px', padding: '12px 16px', fontSize: '14px',
              }}>
                <option value="">What do you need help with?</option>
                <option>Website Design</option>
                <option>Web Development</option>
                <option>Custom Software</option>
                <option>SEO</option>
                <option>Digital Marketing</option>
                <option>AI Automation</option>
                <option>Hosting & Maintenance</option>
                <option>Not Sure Yet</option>
              </select>
            </div>
            <div className="col-12">
              <button className="btn w-100 d-flex align-items-center justify-content-center gap-2" style={{
                background: BLUE, color: WHITE,
                borderRadius: '10px', padding: '13px',
                fontWeight: '700', fontSize: '15px', border: 'none',
              }}>
                <CalendarDays size={16} /> Schedule a Call
              </button>
            </div>
            <div className="col-12">
              <div className="d-flex gap-3 flex-wrap">
                {['No commitment required.', 'We respond within 1 business day.', 'Your details are never shared.'].map(t => (
                  <span key={t} style={{ color: MUTED, fontSize: '11px' }}>✓ {t}</span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT — 4 feature cards */}
        <div className="col-lg-6" style={{ padding: '52px 48px', background: GREY }}>
          <div className="row g-3 h-100 align-content-center">
            {[
              { icon: <Phone size={22} color={BLUE} />, title: '1-on-1 Call', desc: 'Personal attention from our team.' },
              { icon: <Clock size={22} color={BLUE} />, title: '30 Minutes', desc: 'Quick & focused conversation.' },
              { icon: <Gift size={22} color={BLUE} />, title: 'Free Consultation', desc: 'No commitment required.' },
              { icon: <CheckCircle size={22} color={BLUE} />, title: 'Feasibility Check', desc: 'We check technical viability.' },
            ].map(({ icon, title, desc }) => (
              <div className="col-6" key={title}>
                <div style={{
                  background: WHITE,
                  border: '1px solid #f0f0f0',
                  borderRadius: '16px', padding: '24px',
                  height: '100%',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  transition: 'box-shadow 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'}>
                  <div style={{ marginBottom: '12px' }}>{icon}</div>
                  <div style={{ fontWeight: '700', color: DARK, fontSize: '14px', marginBottom: '4px' }}>{title}</div>
                  <div style={{ color: MUTED, fontSize: '12px', lineHeight: 1.5 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  </div>
</div>

    </div>
  )
}