import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Phone, Clock, Gift, CheckCircle, CalendarDays, Rocket, Globe, TrendingUp, Zap, MapPin, BarChart2 } from 'lucide-react'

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

export default function Services() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const prev = () => setActiveTestimonial(i => i === 0 ? testimonials.length - 1 : i - 1)
  const next = () => setActiveTestimonial(i => i === testimonials.length - 1 ? 0 : i + 1)

  return (
    <div style={{ background: WHITE }}>

      {/* ── HERO ── */}
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '120px 32px 60px' }}>

        {/* Breadcrumb */}
        <div className="d-flex align-items-center gap-2 mb-4" style={{ fontSize: '13px', color: MUTED }}>
          <Link to="/" style={{ color: MUTED, textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <span style={{ color: DARK, fontWeight: '600' }}>Services</span>
        </div>

        {/* Split header */}
        <div className="row align-items-end mb-5">
          <div className="col-lg-6">
            <h1 style={{
              fontSize: '3rem', fontWeight: '900',
              color: DARK, letterSpacing: '-1.5px', lineHeight: 1.1,
            }}>
              Powering Growth Through Digital Excellence
            </h1>
          </div>
          <div className="col-lg-6">
            <p style={{ color: MUTED, fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '400px', marginBottom: '20px' }}>
              We provide innovative, results-driven digital services that solve real business problems and drive measurable growth across Africa and beyond.
            </p>
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: BLUE, color: WHITE,
              borderRadius: '40px', padding: '11px 24px',
              fontWeight: '700', fontSize: '14px', textDecoration: 'none',
            }}>
              Get Started <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Hero image bento */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '12px',
          marginBottom: '80px',
        }}>
          {/* Image 1 */}
          <div style={{
            borderRadius: '16px', overflow: 'hidden',
            height: '220px',
            background: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'rgba(37,99,235,0.4)', fontSize: '13px', fontWeight: '600',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '36px', marginBottom: '8px' }}>💻</div>
              Team at Work
            </div>
          </div>

          {/* Stat card */}
          <div style={{
            borderRadius: '16px',
            background: '#F5F4F7',
            padding: '28px',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            height: '220px',
          }}>
            <div style={{ fontSize: '13px', color: MUTED, fontWeight: '600' }}>Satisfied Clients</div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: '900', color: DARK, letterSpacing: '-2px', lineHeight: 1 }}>50+</div>
              <div className="d-flex align-items-center gap-2 mt-3">
                {['#DBEAFE', '#F0FDF4', '#FFF7ED', '#F5F3FF'].map((bg, i) => (
                  <div key={i} style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: bg, border: '2px solid white',
                    marginLeft: i > 0 ? '-8px' : 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '12px',
                  }}>👤</div>
                ))}
                <span style={{ fontSize: '12px', color: MUTED, marginLeft: '4px' }}>+more</span>
              </div>
            </div>
          </div>

          {/* Image 2 */}
          <div style={{
            borderRadius: '16px', overflow: 'hidden',
            height: '220px',
            background: 'linear-gradient(135deg, #F0FDF4, #BBF7D0)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'rgba(22,163,74,0.4)', fontSize: '13px', fontWeight: '600',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '36px', marginBottom: '8px' }}>🌍</div>
              Global Clients
            </div>
          </div>
        </div>

        {/* Services intro */}
        <div className="row align-items-end mb-5">
          <div className="col-lg-6">
            <p style={{ fontSize: '13px', color: MUTED, fontWeight: '600', marginBottom: '12px' }}>Our Service</p>
            <h2 style={{
              fontSize: '2.8rem', fontWeight: '900',
              color: DARK, letterSpacing: '-1px', lineHeight: 1.15,
            }}>
              Comprehensive Solutions, All in One Place
            </h2>
          </div>
          <div className="col-lg-6">
            <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.8, maxWidth: '380px' }}>
              From website design to AI automation — we deliver end-to-end digital services tailored to your business needs.
            </p>
          </div>
        </div>

        {/* Service cards grid */}
        <div className="row g-3 mb-3">
          <div className="col-md-4">
            <div style={{ borderRadius: '20px', overflow: 'hidden', background: '#F5F4F7', height: '100%' }}>
              <div style={{ height: '200px', overflow: 'hidden' }}>
                <img src="/images/Web design and development.webp" alt="Website Design"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontWeight: '800', fontSize: '1rem', color: DARK, marginBottom: '8px' }}>Website Design & Development</h3>
                <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '16px' }}>
                  We design and build websites that look sharp, load fast, and convert visitors into customers.
                </p>
                <Link to="/services/web-development" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: DARK, color: WHITE, borderRadius: '40px',
                  padding: '8px 18px', fontSize: '12px', fontWeight: '700',
                  textDecoration: 'none',
                }}>
                  <ArrowRight size={12} /> Read More
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div style={{ borderRadius: '20px', background: '#f0edfe', padding: '28px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontWeight: '800', fontSize: '1rem', color: DARK, marginBottom: '8px' }}>Custom Software Development</h3>
                <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '20px' }}>
                  Web apps, admin dashboards, booking platforms — scalable systems built for your specific requirements.
                </p>
              </div>
              <Link to="/services/software-development" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: DARK, color: WHITE, borderRadius: '40px',
                padding: '8px 18px', fontSize: '12px', fontWeight: '700',
                textDecoration: 'none', alignSelf: 'flex-start',
              }}>
                <ArrowRight size={12} /> Read More
              </Link>
            </div>
          </div>

          <div className="col-md-4">
            <div style={{ borderRadius: '20px', overflow: 'hidden', background: '#F5F4F7', height: '100%' }}>
              <div style={{ height: '200px', overflow: 'hidden' }}>
                <img src="/images/search-console.webp" alt="SEO"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontWeight: '800', fontSize: '1rem', color: DARK, marginBottom: '8px' }}>SEO & Digital Marketing</h3>
                <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '16px' }}>
                  Consistent SEO work that compounds over time. Most clients see meaningful movement within 90 days.
                </p>
                <Link to="/services/seo" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: DARK, color: WHITE, borderRadius: '40px',
                  padding: '8px 18px', fontSize: '12px', fontWeight: '700',
                  textDecoration: 'none',
                }}>
                  <ArrowRight size={12} /> Read More
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-md-4">
            <div style={{ borderRadius: '20px', background: '#F5F4F7', padding: '28px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontWeight: '800', fontSize: '1rem', color: DARK, marginBottom: '8px' }}>AI Automation</h3>
                <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '20px' }}>
                  Automated workflows, smart lead handling, AI-assisted support. Practical implementations that save time.
                </p>
              </div>
              <Link to="/services/ai-automation" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: DARK, color: WHITE, borderRadius: '40px',
                padding: '8px 18px', fontSize: '12px', fontWeight: '700',
                textDecoration: 'none', alignSelf: 'flex-start',
              }}>
                <ArrowRight size={12} /> Read More
              </Link>
            </div>
          </div>

          <div className="col-md-4">
            <div style={{ borderRadius: '20px', overflow: 'hidden', background: '#e2f4fe', height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '24px 24px 16px' }}>
                <h3 style={{ fontWeight: '800', fontSize: '1rem', color: DARK, marginBottom: '8px' }}>Digital Marketing</h3>
                <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7 }}>
                  Paid search, social media, and email campaigns tied to real business outcomes.
                </p>
              </div>
              <div style={{ flex: 1, minHeight: '140px', overflow: 'hidden' }}>
                <img src="/images/software.webp" alt="Digital Marketing"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div style={{ borderRadius: '20px', background: '#F5F4F7', padding: '28px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontWeight: '800', fontSize: '1rem', color: DARK, marginBottom: '8px' }}>Hosting & Maintenance</h3>
                <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '20px' }}>
                  Server management, security, backups and updates on monthly retainer plans. We keep the lights on.
                </p>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: WHITE, borderRadius: '20px', padding: '6px 14px',
                  fontSize: '12px', fontWeight: '700', color: BLUE, border: '1px solid #BFDBFE',
                }}>
                  <Zap size={12} color={BLUE} /> 99.9% Uptime
                </div>
              </div>
              <Link to="/services" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: DARK, color: WHITE, borderRadius: '40px',
                padding: '8px 18px', fontSize: '12px', fontWeight: '700',
                textDecoration: 'none', alignSelf: 'flex-start', marginTop: '16px',
              }}>
                <ArrowRight size={12} /> Read More
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* ── OUR PROCESS ── */}
      <div style={{ background: GREY, padding: '80px 32px' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
          <div style={{
            background: '#0D1B3E',
            borderRadius: '24px',
            padding: '52px',
            position: 'relative',
            overflow: 'hidden',
          }}>

            {/* dot texture */}
            <div aria-hidden="true" style={{
              position: 'absolute', inset: 0, opacity: 0.04,
              backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
              backgroundSize: '24px 24px', pointerEvents: 'none',
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>

              {/* Header */}
              <div className="row align-items-end mb-5">
                <div className="col-lg-6">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
                    <span style={{ fontSize: '11px', fontWeight: '700', color: 'rgba(255,255,255,0.6)', letterSpacing: '2px' }}>4 SIMPLE STEPS</span>
                  </div>
                  <h2 style={{
                    fontSize: '2.2rem', fontWeight: '900',
                    color: WHITE, letterSpacing: '-1px', lineHeight: 1.2,
                    marginBottom: '0',
                  }}>
                    Simple Process,<br />Powerful Results
                  </h2>
                </div>
                <div className="col-lg-6">
                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.15)' }} />
                </div>
              </div>

              {/* Steps */}
              <div className="row g-3 mb-5">
                {[
                  { num: '01.', title: 'Discovery Call', desc: 'We start with a free 30-minute call to understand your goals, challenges, and what success looks like for your business.' },
                  { num: '02.', title: 'Proposal & Plan', desc: 'We send a clear proposal with timeline, deliverables, and pricing. No surprises — just a straightforward plan.' },
                  { num: '03.', title: 'Build & Deliver', desc: 'We get to work. Regular updates, feedback loops, and transparent communication throughout the entire process.' },
                  { num: '04.', title: 'Launch & Grow', desc: 'We launch, monitor, and optimize. Most clients stay with us long-term for ongoing SEO, maintenance, and growth.' },
                ].map(({ num, title, desc }) => (
                  <div className="col-md-3" key={num}>
                    <div style={{
                      background: 'rgba(255,255,255,0.06)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '16px', padding: '28px',
                      height: '100%',
                      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    }}>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: '700', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>{num}</div>
                        <div style={{ fontWeight: '800', fontSize: '1rem', color: WHITE, marginBottom: '0' }}>{title}</div>
                      </div>
                      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', lineHeight: 1.7, marginTop: '24px', marginBottom: 0 }}>
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom bar */}
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-3" style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '12px', padding: '16px 24px',
              }}>
                <div className="d-flex align-items-center gap-3">
                  <div className="d-flex">
                    {['#DBEAFE', '#F0FDF4', '#FFF7ED', '#F5F3FF'].map((bg, i) => (
                      <div key={i} style={{
                        width: '32px', height: '32px', borderRadius: '50%',
                        background: bg, border: '2px solid rgba(255,255,255,0.2)',
                        marginLeft: i > 0 ? '-8px' : 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '14px',
                      }}>👤</div>
                    ))}
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>
                    Align with Businesses that <strong style={{ color: WHITE }}>Choose Quality</strong>
                  </span>
                </div>
                <Link to="/contact" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: BLUE, color: WHITE,
                  borderRadius: '40px', padding: '10px 22px',
                  fontWeight: '700', fontSize: '14px', textDecoration: 'none',
                }}>
                  <ArrowRight size={16} /> Start Now
                </Link>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ── TESTIMONIALS ── */}
      <div style={{ background: WHITE, padding: '80px 0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px' }}>

          <div className="row align-items-start mb-5">
            <div className="col-lg-4">
              <div className="d-inline-flex align-items-center gap-2 mb-3" style={{
                background: '#EFF6FF', borderRadius: '20px',
                padding: '6px 16px', border: '1px solid #BFDBFE',
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
                <span style={{ fontSize: '12px', fontWeight: '600', color: BLUE }}>Testimonials</span>
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: '900', color: DARK, letterSpacing: '-1px', lineHeight: 1.2 }}>
                Trusted by Businesses Like Yours
              </h2>
            </div>
            <div className="col-lg-6 d-flex align-items-center">
              <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.8, maxWidth: '380px' }}>
                Our clients' success stories speak for themselves — real feedback, real impact, real partnerships.
              </p>
            </div>
            <div className="col-lg-2 d-flex align-items-center justify-content-end gap-2">
              <button onClick={prev} style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: WHITE, border: '1.5px solid #e5e7eb',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = GREY; e.currentTarget.style.borderColor = DARK }}
                onMouseLeave={e => { e.currentTarget.style.background = WHITE; e.currentTarget.style.borderColor = '#e5e7eb' }}>
                <ChevronLeft size={18} color={DARK} />
              </button>
              <button onClick={next} style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: BLUE, border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                <ChevronRight size={18} color={WHITE} />
              </button>
            </div>
          </div>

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
                    <p style={{ color: MUTED, fontSize: '0.88rem', lineHeight: 1.8, marginBottom: '24px' }}>{t.quote}</p>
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

      {/* ── CTA ── */}
      <div style={{
        background: 'linear-gradient(135deg, #0D1117 0%, #1e3a5f 60%, #2563EB 100%)',
        padding: '80px 0', position: 'relative', overflow: 'hidden',
      }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, opacity: 0.05,
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px', pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 1 }}>
          <div style={{ background: WHITE, borderRadius: '24px', overflow: 'hidden' }}>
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
                <h2 style={{ fontSize: '2.4rem', fontWeight: '900', color: DARK, letterSpacing: '-1px', lineHeight: 1.1, marginBottom: '12px' }}>
                  Ready To Start?
                </h2>
                <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '32px' }}>
                  Let's discuss how we can bring your vision to life.
                </p>
                <p style={{ color: DARK, fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>
                  Book a 30-minute call to discuss your project
                </p>
                <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '28px' }}>
                  No sales pitch — just a straight conversation about your requirements and how we can help.
                </p>
                <div className="row g-3">
                  <div className="col-12">
                    <input type="text" className="form-control" placeholder="Your Name *" style={{ borderRadius: '10px', padding: '12px 16px', fontSize: '14px' }} />
                  </div>
                  <div className="col-12">
                    <input type="email" className="form-control" placeholder="Email Address *" style={{ borderRadius: '10px', padding: '12px 16px', fontSize: '14px' }} />
                  </div>
                  <div className="col-12">
                    <input type="tel" className="form-control" placeholder="Phone / WhatsApp" style={{ borderRadius: '10px', padding: '12px 16px', fontSize: '14px' }} />
                  </div>
                  <div className="col-12">
                    <select className="form-select" style={{ borderRadius: '10px', padding: '12px 16px', fontSize: '14px' }}>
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

              {/* RIGHT — cards */}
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
                        background: WHITE, border: '1px solid #f0f0f0',
                        borderRadius: '16px', padding: '24px', height: '100%',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'box-shadow 0.2s',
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