import React, { useState, useEffect, useRef } from 'react'
import { ArrowRight, Play, Globe, Users, TrendingUp, Zap, MapPin, BarChart2, Rocket, Phone, Clock, Gift, CheckCircle, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const WHITE = '#FFFFFF'
const DARK = '#0D1117'
const GREY = '#F9FAFB'
const MUTED = '#6B7280'

const faqs = [
  { q: 'How much does a website cost?', a: "It depends on what you need — and that's not a dodge. Most website projects land between KES 40,000 and KES 250,000. Book a free consultation and we'll give you a real number fast." },
  { q: 'How long does a project take?', a: "A standard website typically takes 2–4 weeks from kickoff to launch. We'll give you a clear timeline during the proposal stage — and we hold to it." },
  { q: 'Do you work with clients outside Kenya?', a: "Yes. We work with clients in Somalia, Uganda, Tanzania, the UK, and elsewhere. WhatsApp, email, video calls — whatever fits your team's workflow." },
  { q: 'What does your SEO service actually include?', a: 'Technical audit, keyword strategy, on-page optimisation, content creation, and link building. We handle the full picture, not just one piece of it.' },
  { q: 'Can you take over a project already in progress?', a: "Often yes. We'll review what exists first and give you an honest read on whether it's worth building on or better to start clean. That assessment costs nothing." },
  { q: 'What happens after my site launches?', a: 'We offer monthly maintenance retainers covering updates, security, backups, and minor content changes. Most clients find it easier than managing it themselves.' },
  { q: 'How do I get started?', a: "Book a free consultation using the form below. We'll get back to you within one business day — usually faster." },
]

const industriesList = [
  { label: 'E-commerce & Retail', desc: 'Online stores, product catalogues, payment integrations and more.' },
  { label: 'Healthcare & Medical', desc: 'Booking systems, patient portals and health information platforms.' },
  { label: 'Financial Services & Fintech', desc: 'Secure platforms for investing, lending, and money management.' },
  { label: 'Education & Training', desc: 'E-learning platforms, course delivery and student management.' },
  { label: 'Logistics & Supply Chain', desc: 'Tracking systems, fleet management and operations dashboards.' },
  { label: 'NGOs & International Development', desc: 'Donor platforms, impact reporting and programme management.' },
  { label: 'Government & Public Sector', desc: 'Citizen portals, public information systems and digital services.' },
  { label: 'Hospitality & Tourism', desc: 'Booking engines, review platforms and guest experience tools.' },
  { label: 'Technology & SaaS', desc: 'Product websites, onboarding flows and developer tools.' },
  { label: 'Professional Services', desc: 'Lead generation, proposal systems and client portals.' },
]

function FaqList() {
  const [openIndex, setOpenIndex] = useState(null)
  return (
    <div>
      {faqs.map(({ q, a }, i) => (
        <div key={i} style={{
          borderBottom: '1px solid #f0f0f0',
          cursor: 'pointer',
        }}
          onClick={() => setOpenIndex(openIndex === i ? null : i)}>
          <div className="d-flex justify-content-between align-items-center" style={{ padding: '20px 0' }}>
            <h4 style={{
              fontWeight: '700', fontSize: '0.95rem',
              color: DARK, margin: 0, paddingRight: '24px',
            }}>{q}</h4>
            <span style={{
              color: MUTED, fontSize: '1.2rem',
              flexShrink: 0, transition: 'transform 0.2s',
              transform: openIndex === i ? 'rotate(180deg)' : 'rotate(0)',
            }}>∧</span>
          </div>
          {openIndex === i && (
            <div style={{ paddingBottom: '20px' }}>
              <p style={{
                color: MUTED, margin: 0,
                lineHeight: 1.8, fontSize: '0.88rem',
                maxWidth: '520px',
              }}>{a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  const [activeIndustry, setActiveIndustry] = useState(0)
  useEffect(() => {
  const timer = setInterval(() => {
    setActiveIndustry(i => i === industriesList.length - 1 ? 0 : i + 1)
  }, 3000)
  return () => clearInterval(timer)
}, [])

  return (
    <div style={{ background: WHITE }}>

      {/* ── HERO ── */}
      <div style={{
        padding: '0',
        paddingTop: '70px',
        marginTop: '-70px',
        overflow: 'visible',
        background: WHITE,
      }}>
        <div style={{
          backgroundImage: 'url(/images/hero-background.webp)',
          backgroundColor: '#73C2FB',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          minHeight: '100vh',
          position: 'relative',
          overflow: 'visible',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>

          {/* Blue overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(10,20,100,0.92) 0%, rgba(20,50,180,0.85) 40%, rgba(15,30,120,0.60) 70%, rgba(10,20,80,0.20) 100%)',
            pointerEvents: 'none',
          }} />

          {/* Glow circle top left */}
          <div style={{
            position: 'absolute', top: '-60px', left: '-60px',
            width: '300px', height: '300px',
            borderRadius: '50%',
            background: 'rgba(80,120,255,0.2)',
            filter: 'blur(60px)',
            pointerEvents: 'none',
          }} />

          {/* Glow circle bottom right */}
          <div style={{
            position: 'absolute', bottom: '0', right: '10%',
            width: '350px', height: '350px',
            borderRadius: '50%',
            background: 'rgba(50,80,255,0.15)',
            filter: 'blur(80px)',
            pointerEvents: 'none',
          }} />

          {/* Main content — max 1200px */}
          <div style={{ position: 'relative', zIndex: 2, flex: 1 }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 32px' }}>
              <div className="row g-0 align-items-center" style={{ padding: '75px 0 20px', minHeight: '70vh' }}>

                {/* LEFT — text content */}
                <div className="col-lg-5 d-flex flex-column justify-content-center">

                  <div className="mb-3">
                    <span style={{
                      background: 'rgba(255,255,255,0.12)',
                      border: '1px solid rgba(255,255,255,0.25)',
                      color: WHITE,
                      fontSize: '11px', fontWeight: '700',
                      padding: '5px 14px', borderRadius: '20px',
                      letterSpacing: '0.05em',
                    }}>Web Design, Development & Digital Marketing</span>
                  </div>

                  <h1 style={{
                    fontSize: '3rem', fontWeight: '900',
                    lineHeight: 1.05, letterSpacing: '-1.5px',
                    color: WHITE, marginBottom: '16px',
                  }}>
                    Transforming Brands Into{' '}
                    <span style={{
                      background: 'linear-gradient(90deg, #60A5FA, #93C5FD)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}>
                      Digital Powerhouses.
                    </span>
                  </h1>

                  <p style={{
                    color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem',
                    lineHeight: 1.75, marginBottom: '28px', maxWidth: '380px',
                  }}>
                    Bluegift Digital helps businesses with web design, development and digital marketing so as
                    build fast, rank higher, and grow online.
                  </p>

                  <div className="d-flex gap-3 flex-wrap">
                    <Link to="/contact" className="btn" style={{
                      background: DARK, color: WHITE,
                      borderRadius: '40px', padding: '12px 28px',
                      fontWeight: '700', fontSize: '14px', border: 'none',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                    }}>
                      Discover →
                    </Link>
                    <Link to="/portfolio" className="btn" style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1.5px solid rgba(255,255,255,0.25)',
                      color: WHITE, borderRadius: '40px',
                      padding: '12px 24px', fontWeight: '600', fontSize: '14px',
                    }}>
                      See Our Work
                    </Link>
                  </div>

                </div>

                {/* RIGHT — parachute */}
                <div className="col-lg-7" style={{ position: 'relative', minHeight: '70vh' }}>
                  <img
                    src="/images/blueparachute (1).webp"
                    alt="Bluegift Digital parachute"
                    className="parachute-sway"
                    style={{
                      width: '70%',
                      maxWidth: '400px',
                      display: 'block',
                      objectFit: 'contain',
                      position: 'absolute',
                      bottom: '-140px',
                      right: '10%',
                      zIndex: 3,
                      filter: 'drop-shadow(0 40px 80px rgba(0,0,100,0.4))',
                    }}
                  />
                </div>

              </div>
            </div>
          </div>

          {/* Bottom features strip */}
          <div style={{ position: 'relative', zIndex: 4 }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 32px' }}>
              <div style={{
                margin: '0 0 32px',
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                padding: '24px 40px',
              }}>
                <div className="row g-3 align-items-center">
                  {[
                    { icon: <MapPin size={20} color={WHITE} />, title: 'Pan-African Reach', desc: 'Serving clients across Kenya, Somalia, UK and beyond' },
                    { icon: <BarChart2 size={20} color={WHITE} />, title: 'Proven SEO Results', desc: 'DR 0 to DR 30 in under 8 months for our clients' },
                    { icon: <Rocket size={20} color={WHITE} />, title: 'Fast Delivery', desc: 'Most websites launched within 2–4 weeks of kickoff' },
                  ].map(({ icon, title, desc }, i) => (
                    <div className="col-md-4" key={title}>
                      <div className="d-flex align-items-start gap-3" style={{
                        borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                        paddingLeft: i > 0 ? '28px' : '0',
                      }}>
                        <div style={{
                          width: '44px', height: '44px', borderRadius: '10px',
                          background: 'rgba(255,255,255,0.12)',
                          border: '1px solid rgba(255,255,255,0.15)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0,
                        }}>{icon}</div>
                        <div>
                          <div style={{ fontWeight: '700', color: WHITE, fontSize: '13px', marginBottom: '4px' }}>{title}</div>
                          <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '11px', lineHeight: 1.6, maxWidth: '180px' }}>{desc}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── TRUST SECTION ── */}
      <div style={{ background: '#F5F4F7', padding: '80px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>

          <div className="row align-items-start mb-5">
            <div className="col-lg-2">
              <span style={{ fontSize: '13px', color: MUTED, fontWeight: '500' }}>
                <span style={{ marginRight: '4px' }}>(01)</span> About Us
              </span>
            </div>
            <div className="col-lg-8 text-end">
              <h2 style={{
                fontSize: '2.2rem', fontWeight: '900',
                color: DARK, lineHeight: 1.3, letterSpacing: '-0.5px',
              }}>
                We are Bluegift, a results-driven digital agency{' '}
                <span style={{ color: MUTED, fontWeight: '400' }}>
                  that combines creativity and technical excellence.
                </span>
              </h2>
            </div>
            <div className="col-lg-2 text-end">
              <span style={{ fontSize: '11px', fontWeight: '700', color: MUTED, letterSpacing: '1.5px' }}>
                ESTABLISHED SINCE 2018
              </span>
            </div>
          </div>

          <div style={{ height: '1px', background: '#e5e5e5', marginBottom: '48px' }} />

          <div className="row align-items-end">
            <div className="col-lg-10">
              <div className="row g-4">
                {[
                  ['50+', 'Projects Delivered'],
                  ['98%', 'Client Satisfaction'],
                  ['8+', 'Countries Served'],
                ].map(([num, label]) => (
                  <div className="col-md-3" key={label}>
                    <div style={{
                      fontSize: '3.5rem', fontWeight: '900',
                      color: DARK, letterSpacing: '-3px', lineHeight: 1, marginBottom: '8px',
                    }}>{num}</div>
                    <div style={{ fontSize: '0.82rem', color: MUTED, fontWeight: '400' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-2 text-end">
              <div style={{ fontSize: '12px', color: MUTED, marginBottom: '4px' }}>Real Data</div>
              <div style={{ fontSize: '12px', color: MUTED, fontWeight: '600' }}>Trusted</div>
            </div>
          </div>

        </div>
      </div>

      {/* ── SERVICES ── */}
      <div style={{ background: WHITE }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 32px' }}>

          <div className="row align-items-end mb-5">
            <div className="col-lg-6">
               <div className="d-inline-flex align-items-center gap-2 mb-3" style={{
        background: WHITE, borderRadius: '20px',
        padding: '6px 16px', border: '1px solid #e5e7eb',
      }}>
        <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
        <span style={{ fontSize: '12px', fontWeight: '600', color: DARK }}>OUR SERVICES</span>
      </div>
              <h2 style={{
                fontWeight: '900', fontSize: '2.4rem',
                color: DARK, letterSpacing: '-1px', lineHeight: 1.15,
              }}>
                Professional Services That<br />Showcase Our Expertise.
              </h2>
            </div>
            <div className="col-lg-6">
              <p style={{ color: MUTED, fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '360px' }}>
                From creative design to technical solutions, our services define industry excellence across Africa and beyond.
              </p>
            </div>
          </div>

          {/* Row 1 */}
          <div className="row g-3 mb-3">
            <div className="col-md-4">
              <div style={{ borderRadius: '20px', overflow: 'hidden', background: '#F5F4F7', height: '100%' }}>
                <div style={{ height: '200px', overflow: 'hidden' }}>
                  <img src="/images/Web design and development.webp" alt="Website Design"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontWeight: '800', fontSize: '0.95rem', color: DARK, marginBottom: '8px' }}>Website Design & Development</h3>
                  <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, margin: 0 }}>
                    We develop beautiful design and user-friendly interfaces for websites and mobile applications.
                  </p>
                  <div className="d-flex gap-2 mt-3">
                    {[BLUE, ORANGE].map((c, i) => (
                      <div key={i} style={{ width: '28px', height: '28px', borderRadius: '50%', background: c, border: '2px solid white', boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div style={{ borderRadius: '20px', background: '#f0edfe', padding: '28px', height: '100%' }}>
                <h3 style={{ fontWeight: '800', fontSize: '0.95rem', color: DARK, marginBottom: '10px' }}>Custom Software Development</h3>
                <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '20px' }}>
                  We select the right stack and build scalable systems — web apps, admin dashboards, booking platforms and more.
                </p>
                <div className="d-flex gap-2">
                  {[BLUE, '#6366F1', '#10B981'].map((c, i) => (
                    <div key={i} style={{ width: '28px', height: '28px', borderRadius: '50%', background: c, border: '2px solid white', boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }} />
                  ))}
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div style={{ borderRadius: '20px', overflow: 'hidden', background: '#F5F4F7', height: '100%' }}>
                <div style={{ height: '200px', overflow: 'hidden' }}>
                  <img src="/images/search-console.webp" alt="SEO"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontWeight: '800', fontSize: '0.95rem', color: DARK, marginBottom: '8px' }}>SEO & Digital Marketing</h3>
                  <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, margin: 0 }}>
                    No shortcuts, no black-hat tactics — just consistent work that compounds over time.
                  </p>
                  <div className="d-flex gap-2 mt-3">
                    {[ORANGE, BLUE].map((c, i) => (
                      <div key={i} style={{ width: '28px', height: '28px', borderRadius: '50%', background: c, border: '2px solid white', boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="row g-3">
            <div className="col-md-4">
              <div style={{ borderRadius: '20px', background: '#F5F4F7', padding: '28px', height: '100%' }}>
                <h3 style={{ fontWeight: '800', fontSize: '0.95rem', color: DARK, marginBottom: '10px' }}>AI Automation</h3>
                <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '20px' }}>
                  Automated workflows, smart lead handling, AI-assisted support. Practical implementations that save time and money.
                </p>
                <div className="d-flex gap-2">
                  {['#6366F1', '#10B981'].map((c, i) => (
                    <div key={i} style={{ width: '28px', height: '28px', borderRadius: '50%', background: c, border: '2px solid white', boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }} />
                  ))}
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div style={{ borderRadius: '20px', overflow: 'hidden', background: '#e2f4fe', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '24px 24px 16px' }}>
                  <h3 style={{ fontWeight: '800', fontSize: '0.95rem', color: DARK, marginBottom: '8px' }}>Website or Web Service Development</h3>
                  <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7 }}>
                    We develop beautiful design and user-friendly interfaces for websites and mobile applications.
                  </p>
                </div>
                <div style={{ flex: 1, minHeight: '140px', overflow: 'hidden' }}>
                  <img src="/images/software.webp" alt="Software Development"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div style={{ borderRadius: '20px', background: '#F5F4F7', padding: '28px', height: '100%' }}>
                <h3 style={{ fontWeight: '800', fontSize: '0.95rem', color: DARK, marginBottom: '10px' }}>Hosting & Maintenance</h3>
                <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '20px' }}>
                  Server management, security monitoring, backups and updates on monthly retainer plans. We keep the lights on.
                </p>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: WHITE, borderRadius: '20px', padding: '6px 14px',
                  fontSize: '12px', fontWeight: '700', color: BLUE, border: '1px solid #BFDBFE',
                }}>
                  <Zap size={12} color={BLUE} /> 99.9% Uptime Guaranteed
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

     {/* ── INDUSTRIES ── */}
<div style={{ background: WHITE, padding: '80px 0' }}>
  <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>

    <div style={{ borderRadius: '24px', overflow: 'hidden', position: 'relative', minHeight: '500px' }}>

      {/* BG Image */}
      <img
        src="/images/industries-bg.webp"
        alt="Industries we serve"
        style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
      />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.75) 100%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2, padding: '48px',
        minHeight: '500px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      }}>

        {/* Top */}
        <div style={{ maxWidth: '480px' }}>
          <div className="d-inline-flex align-items-center gap-2 mb-3" style={{
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px', padding: '6px 16px',
            border: '1px solid rgba(255,255,255,0.2)',
          }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: ORANGE, display: 'inline-block' }} />
            <span style={{ fontSize: '12px', fontWeight: '600', color: WHITE }}>WHO IT'S FOR</span>
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '900', color: WHITE, marginBottom: '16px', lineHeight: 1.2 }}>
            Web design, development and digital marketing solutions
            Built for Every Type of Business
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '24px', maxWidth: '360px' }}>
            Whether you run a store, build software, or serve international clients — we have a solution tailored for you.
          </p>

          {/* Dot navigation */}
          <div className="d-flex gap-2">
            {industriesList.map((_, i) => (
              <button key={i} onClick={() => setActiveIndustry(i)} style={{
                width: activeIndustry === i ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: activeIndustry === i ? ORANGE : 'rgba(255,255,255,0.4)',
                border: 'none', cursor: 'pointer', padding: 0,
                transition: 'all 0.3s',
              }} />
            ))}
          </div>
        </div>

        {/* Bottom — industry name + arrows */}
        <div className="d-flex align-items-end justify-content-between">
          <div>
            <div style={{
              fontSize: '3.2rem', fontWeight: '900',
              color: ORANGE, letterSpacing: '-1px',
              lineHeight: 1.1, marginBottom: '8px',
              transition: 'all 0.3s',
            }}>
              {industriesList[activeIndustry].label}
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', margin: 0 }}>
              {industriesList[activeIndustry].desc}
            </p>
          </div>

          {/* Arrow navigation */}
          <div className="d-flex gap-2">
            <button
              onClick={() => setActiveIndustry(i => i === 0 ? industriesList.length - 1 : i - 1)}
              style={{
                width: '44px', height: '44px', borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.25)',
                color: WHITE, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}>
              ←
            </button>
            <button
              onClick={() => setActiveIndustry(i => i === industriesList.length - 1 ? 0 : i + 1)}
              style={{
                width: '44px', height: '44px', borderRadius: '50%',
                background: ORANGE,
                border: 'none',
                color: WHITE, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
              →
            </button>
          </div>
        </div>

      </div>
    </div>

  </div>
</div>

{/* ── WHY CHOOSE US ── */}
<div style={{ background: WHITE, padding: '80px 0' }}>
  <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>

    {/* Header */}
    <div className="text-center mb-5">
 <div className="d-inline-flex align-items-center gap-2 mb-3" style={{
        background: WHITE, borderRadius: '20px',
        padding: '6px 16px', border: '1px solid #e5e7eb',
      }}>
        <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
        <span style={{ fontSize: '12px', fontWeight: '600', color: DARK }}>WHY CHOOSE US</span>
      </div>
      <h2 style={{
        fontSize: '2.4rem', fontWeight: '900',
        color: DARK, letterSpacing: '-1px',
        lineHeight: 1.15, maxWidth: '700px', margin: '0 auto 16px',
      }}>
        Power Your Growth with Proven Digital Solutions
      </h2>
      <p style={{ color: MUTED, fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '480px', margin: '0 auto' }}>
        Gain access to the expertise, tools and strategy you need to build, rank, and grow your business online.
      </p>
    </div>

    {/* Row 1 — 40% | 60% */}
    <div className="row g-3 mb-3">

      {/* Card 1 — 40% — big stat */}
      <div className="col-md-5">
        <div style={{
          background: '#F5F4F7', borderRadius: '20px',
          padding: '40px', height: '100%',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between', minHeight: '220px',
        }}>
          <div style={{
            fontSize: '4.5rem', fontWeight: '900',
            color: DARK, letterSpacing: '-3px', lineHeight: 1,
          }}>50+</div>
          <div style={{ color: MUTED, fontSize: '0.88rem', lineHeight: 1.7 }}>
            Web design,development and digital marketing projects delivered across Kenya, Somalia, the UK and beyond, for businesses of all sizes.
          </div>
        </div>
      </div>

      {/* Card 2 — 60% — trusted by */}
      <div className="col-md-7">
        <div style={{
          background: '#F5F4F7', borderRadius: '20px',
          padding: '40px', height: '100%', minHeight: '220px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          <div style={{ color: DARK, fontSize: '1rem', fontWeight: '700', marginBottom: '24px' }}>
            Trusted by businesses in
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '10px',
          }}>
            {[
              '🇰🇪 Kenya', '🇸🇴 Somalia', '🇬🇧 UK', '🇺🇸 United States',
              '🇹🇿 Tanzania', '🇧🇭 Bahrain', '🌍 East Africa', '🌐 Global',
            ].map((country, i) => (
              <div key={i} style={{
                background: WHITE, borderRadius: '10px',
                padding: '8px 10px', fontSize: '11px',
                fontWeight: '600', color: DARK,
                textAlign: 'center', border: '1px solid #e5e7eb',
              }}>
                {country}
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>

    {/* Row 2 — 70% | 30% */}
    <div className="row g-3">

      {/* Card 3 — 70% — feature highlight */}
      <div className="col-md-8">
        <div style={{
          background: '#F5F4F7', borderRadius: '20px',
          padding: '0', height: '100%',
          minHeight: '240px', overflow: 'hidden',
          display: 'flex',
        }}>
          {/* Left — text */}
          <div style={{ padding: '36px', flex: 1 }}>
            <h3 style={{ fontWeight: '800', fontSize: '1.3rem', color: DARK, marginBottom: '12px' }}>
              Same Team,<br />Start to Finish
            </h3>
            <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '20px', maxWidth: '240px' }}>
              No bait-and-switch. The people on the discovery call are the people accountable and guiding the journey from brief to launch.
            </p>
            <div className="d-flex flex-column gap-2">
              {[
                { icon: <MapPin size={13} color={BLUE} />, text: 'Pan-African expertise & local market knowledge' },
                { icon: <BarChart2 size={13} color={BLUE} />, text: 'Honest reporting: real metrics, no vanity numbers' },
                { icon: <Rocket size={13} color={BLUE} />, text: 'Fast delivery: most sites live in 2–4 weeks' },
              ].map(({ icon, text }, i) => (
                <div key={i} className="d-flex align-items-center gap-2">
                  <div style={{
                    width: '26px', height: '26px', borderRadius: '7px',
                    background: '#EFF6FF', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>{icon}</div>
                  <span style={{ fontSize: '12px', color: MUTED }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual placeholder */}
          <div style={{
            width: '240px', flexShrink: 0,
            background: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexDirection: 'column', gap: '8px',
            color: 'rgba(37,99,235,0.4)', fontSize: '12px', fontWeight: '600',
          }}>
            <div style={{ fontSize: '36px' }}>📊</div>
            <div>Dashboard Preview</div>
          </div>
        </div>
      </div>

      {/* Card 4 — 30% — big stat dark */}
      <div className="col-md-4">
        <div style={{
          background: DARK, borderRadius: '20px',
          padding: '36px', height: '100%',
          minHeight: '240px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          <div style={{
            fontSize: '3.8rem', fontWeight: '900',
            color: WHITE, letterSpacing: '-3px', lineHeight: 1,
          }}>DR 30</div>
          <div>
            <div style={{
              color: 'rgba(255,255,255,0.6)', fontSize: '0.83rem',
              lineHeight: 1.6, marginBottom: '16px',
            }}>
              Domain Rating achieved in under 8 months — from DR 0 through consistent SEO strategy.
            </div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              background: 'rgba(249,115,22,0.15)',
              border: '1px solid rgba(249,115,22,0.3)',
              borderRadius: '20px', padding: '6px 14px',
              fontSize: '12px', fontWeight: '700', color: ORANGE,
            }}>
              <TrendingUp size={12} color={ORANGE} /> Proven SEO Results
            </div>
          </div>
        </div>
      </div>

    </div>

  </div>
</div>

      {/* ── CASE STUDIES ── */}
<div style={{ background: GREY, padding: '80px 0' }}>
  <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>

    {/* Header */}
    <div className="text-center mb-5">
      <div className="d-inline-flex align-items-center gap-2 mb-3" style={{
        background: WHITE, borderRadius: '20px',
        padding: '6px 16px', border: '1px solid #e5e7eb',
      }}>
        <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
        <span style={{ fontSize: '12px', fontWeight: '600', color: DARK }}>WORK WE'RE PROUD OF</span>
      </div>
      <h2 style={{
        fontSize: '2.4rem', fontWeight: '900',
        color: DARK, letterSpacing: '-1px', lineHeight: 1.15,
      }}>Recent Work</h2>
      <p style={{ color: MUTED, fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '460px', margin: '12px auto 0' }}>
        Real projects, real results. Here's how we've helped businesses grow online.
      </p>
    </div>

    {/* Case Study 1 — image left, content right */}
    <div className="row g-0 mb-3" style={{
      background: WHITE, borderRadius: '20px',
      overflow: 'hidden', border: '1px solid #f0f0f0',
    }}>
      <div className="col-md-5" style={{ minHeight: '280px' }}>
        <div style={{
          height: '100%', minHeight: '280px',
          background: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'rgba(37,99,235,0.4)', fontSize: '13px', fontWeight: '600',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '40px', marginBottom: '8px' }}>✈️</div>
            AIRMUJ Website
          </div>
        </div>
      </div>
      <div className="col-md-7" style={{ padding: '36px' }}>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h3 style={{ fontWeight: '900', fontSize: '1.3rem', color: DARK, margin: 0 }}>AIRMUJ</h3>
          <span style={{
            background: '#EFF6FF', color: BLUE,
            borderRadius: '20px', padding: '4px 12px',
            fontSize: '11px', fontWeight: '700',
          }}>Aviation & Transport</span>
        </div>
        <div className="row g-3 mb-4">
          <div className="col-6">
            <div className="d-flex align-items-center gap-1 mb-1">
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: ORANGE, display: 'inline-block' }} />
              <span style={{ fontSize: '12px', fontWeight: '700', color: DARK }}>Challenge</span>
            </div>
            <p style={{ color: MUTED, fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>
              Build an online presence for an airline that had none — and handle inquiries without adding headcount.
            </p>
          </div>
          <div className="col-6">
            <div className="d-flex align-items-center gap-1 mb-1">
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
              <span style={{ fontSize: '12px', fontWeight: '700', color: DARK }}>Result</span>
            </div>
            <p style={{ color: MUTED, fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>
              Full brand website + inquiry management system. Response time dropped from days to hours.
            </p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '20px' }}>
          <div className="row g-3">
            {[
              ['90%', 'Faster inquiry response'],
              ['100%', 'Online presence built'],
              ['4 Weeks', 'Delivery timeline'],
            ].map(([num, label]) => (
              <div className="col-4" key={label}>
                <div style={{ fontSize: '1.4rem', fontWeight: '900', color: DARK, letterSpacing: '-1px', lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: '11px', color: MUTED, marginTop: '4px', lineHeight: 1.4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Case Study 2 — content left, image right */}
    <div className="row g-0 mb-3" style={{
      background: WHITE, borderRadius: '20px',
      overflow: 'hidden', border: '1px solid #f0f0f0',
    }}>
      <div className="col-md-7" style={{ padding: '36px' }}>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h3 style={{ fontWeight: '900', fontSize: '1.3rem', color: DARK, margin: 0 }}>Tabaarak ICT Solutions</h3>
          <span style={{
            background: '#F0FDF4', color: '#16A34A',
            borderRadius: '20px', padding: '4px 12px',
            fontSize: '11px', fontWeight: '700',
          }}>Technology & IT</span>
        </div>
        <div className="row g-3 mb-4">
          <div className="col-6">
            <div className="d-flex align-items-center gap-1 mb-1">
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: ORANGE, display: 'inline-block' }} />
              <span style={{ fontSize: '12px', fontWeight: '700', color: DARK }}>Challenge</span>
            </div>
            <p style={{ color: MUTED, fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>
              Grow organic search visibility against players with far bigger marketing budgets.
            </p>
          </div>
          <div className="col-6">
            <div className="d-flex align-items-center gap-1 mb-1">
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
              <span style={{ fontSize: '12px', fontWeight: '700', color: DARK }}>Result</span>
            </div>
            <p style={{ color: MUTED, fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>
              DR grew from 0 to DR 30 in under 8 months through content-led SEO strategy.
            </p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '20px' }}>
          <div className="row g-3">
            {[
              ['DR 30', 'Domain Rating achieved'],
              ['150+', 'Articles published'],
              ['8 Months', 'Time to results'],
            ].map(([num, label]) => (
              <div className="col-4" key={label}>
                <div style={{ fontSize: '1.4rem', fontWeight: '900', color: DARK, letterSpacing: '-1px', lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: '11px', color: MUTED, marginTop: '4px', lineHeight: 1.4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="col-md-5" style={{ minHeight: '280px' }}>
        <div style={{
          height: '100%', minHeight: '280px',
          background: 'linear-gradient(135deg, #F0FDF4, #BBF7D0)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'rgba(22,163,74,0.4)', fontSize: '13px', fontWeight: '600',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '40px', marginBottom: '8px' }}>💻</div>
            Tabaarak Website
          </div>
        </div>
      </div>
    </div>


    {/* Case Study 3 — image left, content right */}
    <div className="row g-0 mb-5" style={{
      background: WHITE, borderRadius: '20px',
      overflow: 'hidden', border: '1px solid #f0f0f0',
    }}>
      <div className="col-md-5" style={{ minHeight: '280px' }}>
        <div style={{
          height: '100%', minHeight: '280px',
          background: 'linear-gradient(135deg, #FFF7ED, #FED7AA)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'rgba(249,115,22,0.4)', fontSize: '13px', fontWeight: '600',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '40px', marginBottom: '8px' }}>🏥</div>
            Your Project
          </div>
        </div>
      </div>
      <div className="col-md-7" style={{ padding: '36px' }}>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h3 style={{ fontWeight: '900', fontSize: '1.3rem', color: DARK, margin: 0 }}>Your Business Here</h3>
          <span style={{
            background: '#FFF7ED', color: ORANGE,
            borderRadius: '20px', padding: '4px 12px',
            fontSize: '11px', fontWeight: '700',
          }}>Your Industry</span>
        </div>
        <div className="row g-3 mb-4">
          <div className="col-6">
            <div className="d-flex align-items-center gap-1 mb-1">
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: ORANGE, display: 'inline-block' }} />
              <span style={{ fontSize: '12px', fontWeight: '700', color: DARK }}>Challenge</span>
            </div>
            <p style={{ color: MUTED, fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>
              One sentence describing the core challenge your business faced.
            </p>
          </div>
          <div className="col-6">
            <div className="d-flex align-items-center gap-1 mb-1">
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
              <span style={{ fontSize: '12px', fontWeight: '700', color: DARK }}>Result</span>
            </div>
            <p style={{ color: MUTED, fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>
              Specific solution and measurable outcome delivered.
            </p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '20px' }}>
          <div className="row g-3">
            {[
              ['X%', 'Key metric one'],
              ['X+', 'Key metric two'],
              ['X Weeks', 'Delivery timeline'],
            ].map(([num, label]) => (
              <div className="col-4" key={label}>
                <div style={{ fontSize: '1.4rem', fontWeight: '900', color: DARK, letterSpacing: '-1px', lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: '11px', color: MUTED, marginTop: '4px', lineHeight: 1.4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* CTA Button */}
    <div className="text-center">
      <Link to="/case-studies" style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        background: DARK, color: WHITE,
        borderRadius: '40px', padding: '14px 32px',
        fontWeight: '700', fontSize: '15px',
        textDecoration: 'none',
        transition: 'opacity 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
        View All Case Studies <ArrowRight size={16} />
      </Link>
    </div>

  </div>
</div>

{/* ── FAQs ── */}
<div style={{ background: WHITE, padding: '80px 0' }}>
  <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
    <div className="row g-5">

      {/* LEFT — heading + stats */}
      <div className="col-lg-5 d-flex flex-column justify-content-between">
        <div>
          <div className="d-inline-flex align-items-center gap-2 mb-3" style={{
            background: WHITE, borderRadius: '20px',
            padding: '6px 16px', border: '1px solid #e5e7eb',
          }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
            <span style={{ fontSize: '12px', fontWeight: '600', color: DARK }}>COMMON QUESTIONS</span>
          </div>

          <h2 style={{
            fontSize: '2.4rem', fontWeight: '900',
            color: DARK, letterSpacing: '-1px',
            lineHeight: 1.15, marginBottom: '16px',
          }}>
            Frequently Asked Questions
          </h2>

          <p style={{
            color: MUTED, fontSize: '0.9rem',
            lineHeight: 1.8, maxWidth: '340px', marginBottom: '48px',
          }}>
            Get answers to common questions about our development process, project complexity, and timelines.
          </p>
        </div>

        {/* Bottom stats */}
        <div className="row g-4">
          {[
            ['50+', 'Clients'],
            ['6+', 'Years'],
            ['100%', 'On Time'],
            ['98+', 'Success Rate'],
          ].map(([num, label]) => (
            <div className="col-6" key={label}>
              <div style={{
                fontSize: '2.2rem', fontWeight: '900',
                color: DARK, letterSpacing: '-2px', lineHeight: 1,
                marginBottom: '4px',
              }}>{num}</div>
              <div style={{ fontSize: '0.8rem', color: MUTED }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — accordion */}
      <div className="col-lg-7">
        <FaqList />
      </div>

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