import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Zap, Globe, TrendingUp, BarChart2, Rocket, Code, Database, Smartphone } from 'lucide-react'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const WHITE = '#FFFFFF'
const DARK = '#0D1117'
const GREY = '#F9FAFB'
const MUTED = '#6B7280'

export default function SoftwareDevelopment() {
  return (
    <div style={{ background: WHITE }}>

      {/* HERO */}
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '120px 32px 80px' }}>

        {/* Breadcrumb */}
        <div className="d-flex align-items-center gap-2 mb-5" style={{ fontSize: '13px', color: MUTED }}>
          <Link to="/" style={{ color: MUTED, textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <Link to="/services" style={{ color: MUTED, textDecoration: 'none' }}>Services</Link>
          <span>/</span>
          <span style={{ color: DARK, fontWeight: '600' }}>Custom Software Development</span>
        </div>

        {/* Headline */}
        <div className="row align-items-end mb-5">
          <div className="col-lg-7">
            <p style={{ fontSize: '12px', fontWeight: '700', color: MUTED, letterSpacing: '2px', marginBottom: '16px' }}>
              SERVICES WE SPECIALISE IN
            </p>
            <h1 style={{
              fontSize: '3.5rem', fontWeight: '900',
              color: DARK, letterSpacing: '-2px', lineHeight: 1.05,
            }}>
              CUSTOM SOFTWARE,{' '}
              <span style={{ color: '#D1D5DB' }}>BUILT FOR YOUR EXACT REQUIREMENTS</span>
            </h1>
          </div>
          <div className="col-lg-5">
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: DARK, color: WHITE,
              borderRadius: '40px', padding: '12px 24px',
              fontWeight: '700', fontSize: '14px', textDecoration: 'none',
            }}>
              Get in Touch <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Full width image */}
        <div style={{
          borderRadius: '20px', overflow: 'hidden',
          height: '420px', marginBottom: '80px',
          background: 'linear-gradient(135deg, #F5F3FF 0%, #DDD6FE 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ textAlign: 'center', color: 'rgba(109,40,217,0.4)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>⚙️</div>
            <div style={{ fontWeight: '600', fontSize: '14px' }}>Software Development Hero Image</div>
          </div>
        </div>

        {/* About split */}
        <div className="row g-5 mb-5" style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '80px' }}>
          <div className="col-lg-5">
            <h2 style={{
              fontSize: '1.3rem', fontWeight: '900',
              color: DARK, lineHeight: 1.5,
            }}>
              WHEN OFF-THE-SHELF TOOLS DO NOT CUT IT, WE BUILD EXACTLY WHAT YOU NEED.
            </h2>
          </div>
          <div className="col-lg-7">
            <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.9, marginBottom: '16px' }}>
              Bluegift Digital builds custom software for businesses across Africa and beyond — web apps, admin systems, booking platforms, internal dashboards, and more. We have built for logistics, finance, healthcare, and education sectors.
            </p>
            <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.9 }}>
              If your requirements are more involved than most, that is fine. It is where we tend to do our sharpest work.
            </p>
          </div>
        </div>

      </div>

      {/* PROCESS */}
      <div style={{ background: GREY, padding: '80px 0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px' }}>

          <p style={{ fontSize: '12px', fontWeight: '700', color: MUTED, letterSpacing: '2px', marginBottom: '16px' }}>
            PROCESS
          </p>
          <h2 style={{
            fontSize: '2.2rem', fontWeight: '900',
            color: DARK, letterSpacing: '-1px', lineHeight: 1.2,
            maxWidth: '600px', marginBottom: '48px',
          }}>
            A CLEAR PROCESS FROM BRIEF TO BUILD TO LAUNCH.
          </h2>

          <div className="row g-3">
            {[
              {
                num: '01',
                title: 'Requirements and Scoping',
                desc: 'We map out exactly what needs to be built — user flows, features, integrations, and edge cases. No surprises later.',
              },
              {
                num: '02',
                title: 'Architecture and Design',
                desc: 'We choose the right stack and design the system architecture before writing a single line of code.',
              },
              {
                num: '03',
                title: 'Build and Test',
                desc: 'Iterative development with regular builds for your review. We test thoroughly before anything goes live.',
              },
              {
                num: '04',
                title: 'Deploy and Support',
                desc: 'We deploy to your server or hosting environment and provide ongoing support — fixing bugs, adding features, and keeping things running.',
              },
            ].map(({ num, title, desc }) => (
              <div className="col-md-3" key={num}>
                <div style={{
                  background: WHITE, borderRadius: '16px',
                  padding: '28px', height: '100%',
                  border: '1px solid #f0f0f0',
                }}>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: MUTED, marginBottom: '12px' }}>{num}</div>
                  <h3 style={{ fontWeight: '800', fontSize: '0.95rem', color: DARK, marginBottom: '16px', lineHeight: 1.4 }}>{title}</h3>
                  <p style={{ color: MUTED, fontSize: '0.82rem', lineHeight: 1.7, margin: 0 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* SERVICES LIST — dark blue bg */}
      <div style={{
        background: 'linear-gradient(135deg, #0D1117 0%, #1e3a5f 60%, #1B5DA4 100%)',
        padding: '80px 0',
        position: 'relative', overflow: 'hidden',
      }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px', pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 1 }}>

          <p style={{ fontSize: '12px', fontWeight: '700', color: 'rgba(255,255,255,0.4)', letterSpacing: '2px', marginBottom: '16px' }}>
            WHAT WE BUILD
          </p>
          <h2 style={{
            fontSize: '2rem', fontWeight: '900', color: WHITE,
            letterSpacing: '-1px', lineHeight: 1.2, marginBottom: '48px',
          }}>
            DISCOVER OUR CUSTOM SOFTWARE SOLUTIONS
          </h2>

          {[
            {
              tag: 'WEB APPLICATIONS',
              title: 'BUILD POWERFUL WEB APPS THAT SOLVE REAL BUSINESS PROBLEMS',
              desc: 'From customer portals to internal tools — we build web applications that are fast, secure, and scalable. Built on modern stacks with clean code and robust architecture.',
              capabilities: ['NODE.JS', 'REACT', 'MYSQL', 'REST APIs'],
              imgIcon: '🌐',
              imgBg: 'linear-gradient(135deg, #1e3a5f, #2563EB)',
            },
            {
              tag: 'ADMIN SYSTEMS',
              title: 'CUSTOM ADMIN PANELS AND DASHBOARDS FOR YOUR OPERATIONS',
              desc: 'We build custom admin systems that give you full control — inquiry management, appointment systems, inventory dashboards, and more. Built for your workflow, not a generic one.',
              capabilities: ['CUSTOM DASHBOARDS', 'USER MANAGEMENT', 'ANALYTICS'],
              imgIcon: '📊',
              imgBg: 'linear-gradient(135deg, #1B5DA4, #1e3a5f)',
            },
            {
              tag: 'MOBILE APPS',
              title: 'CROSS-PLATFORM MOBILE APPS FOR ANDROID AND IOS',
              desc: 'We build React and Capacitor-based mobile apps that run on both Android and iOS from a single codebase — faster to build, easier to maintain, and ready for the Play Store.',
              capabilities: ['REACT', 'CAPACITOR', 'ANDROID', 'IOS'],
              imgIcon: '📱',
              imgBg: 'linear-gradient(135deg, #2563EB, #1e3a5f)',
            },
            {
              tag: 'PAYMENT INTEGRATIONS',
              title: 'M-PESA AND PAYMENT GATEWAY INTEGRATIONS THAT WORK',
              desc: 'We have built M-Pesa STK push integrations, PayHero, and other payment gateway connections. If your customers are in Kenya or East Africa, we know how to handle payments.',
              capabilities: ['M-PESA STK PUSH', 'PAYHERO', 'PAYMENT GATEWAYS'],
              imgIcon: '💳',
              imgBg: 'linear-gradient(135deg, #0D1117, #1B5DA4)',
            },
          ].map(({ tag, title, desc, capabilities, imgIcon, imgBg }, i) => (
            <div key={i} style={{
              borderTop: '1px solid rgba(255,255,255,0.08)',
              padding: '48px 0',
            }}>
              <div className="row g-5 align-items-center">

                <div className={`col-lg-6 ${i % 2 === 1 ? 'order-lg-2' : ''}`}>
                  <p style={{ fontSize: '11px', fontWeight: '700', color: 'rgba(255,255,255,0.4)', letterSpacing: '2px', marginBottom: '16px' }}>
                    + {tag}
                  </p>
                  <h3 style={{
                    fontSize: '1.4rem', fontWeight: '900',
                    color: WHITE, lineHeight: 1.3, marginBottom: '16px',
                  }}>{title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem', lineHeight: 1.8, marginBottom: '24px' }}>
                    {desc}
                  </p>
                  <div className="d-flex align-items-center gap-3 flex-wrap">
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', fontWeight: '600', letterSpacing: '1px' }}>CAPABILITIES</span>
                    {capabilities.map(c => (
                      <span key={c} style={{
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        color: WHITE, borderRadius: '20px',
                        padding: '4px 12px', fontSize: '11px', fontWeight: '700',
                      }}>{c}</span>
                    ))}
                  </div>
                </div>

                <div className={`col-lg-6 ${i % 2 === 1 ? 'order-lg-1' : ''}`}>
                  <div style={{
                    borderRadius: '16px', overflow: 'hidden',
                    height: '280px', background: imgBg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}>
                    <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)' }}>
                      <div style={{ fontSize: '48px', marginBottom: '8px' }}>{imgIcon}</div>
                      <div style={{ fontSize: '12px', fontWeight: '600' }}>{tag} Preview</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* WHY CHOOSE THIS SERVICE */}
      <div style={{ background: WHITE, padding: '80px 0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px' }}>
          <div className="row align-items-end mb-5">
            <div className="col-lg-6">
              <h2 style={{ fontSize: '2rem', fontWeight: '900', color: DARK, letterSpacing: '-1px', lineHeight: 1.2 }}>
                Why Choose Bluegift for Software Development?
              </h2>
            </div>
            <div className="col-lg-6">
              <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.8, maxWidth: '380px' }}>
                We build software that solves real problems — not over-engineered systems that are hard to maintain.
              </p>
            </div>
          </div>

          <div className="row g-3">
            {[
              {
                icon: <Code size={20} color={BLUE} />,
                title: 'Clean, Maintainable Code',
                desc: 'We write code that is readable, documented, and easy to hand over or extend in the future.',
              },
              {
                icon: <Globe size={20} color={BLUE} />,
                title: 'Pan-African Expertise',
                desc: 'We have built for logistics, finance, healthcare, and education across Kenya, Somalia, and beyond.',
              },
              {
                icon: <Zap size={20} color={BLUE} />,
                title: 'Fast Turnaround',
                desc: 'We move fast without cutting corners. Most projects are delivered on time and within budget.',
              },
              {
                icon: <Database size={20} color={BLUE} />,
                title: 'Right Stack for the Job',
                desc: 'We choose the technology that fits your project — not the one that is easiest for us.',
              },
              {
                icon: <Smartphone size={20} color={BLUE} />,
                title: 'Mobile-First Thinking',
                desc: 'Most of your users are on mobile. Everything we build works perfectly on phones and tablets.',
              },
              {
                icon: <CheckCircle size={20} color={BLUE} />,
                title: 'Post-Launch Support',
                desc: 'We stay involved after launch — fixing bugs, adding features, and keeping your software running smoothly.',
              },
            ].map(({ icon, title, desc }) => (
              <div className="col-md-4" key={title}>
                <div style={{
                  background: GREY, borderRadius: '16px',
                  padding: '28px', height: '100%',
                  border: '1px solid #f0f0f0',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px',
                    background: '#EFF6FF', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    marginBottom: '16px',
                  }}>{icon}</div>
                  <h3 style={{ fontWeight: '800', fontSize: '0.95rem', color: DARK, marginBottom: '8px' }}>{title}</h3>
                  <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, margin: 0 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* CTA */}
      <div style={{
        background: 'linear-gradient(135deg, #0D1117 0%, #1e3a5f 60%, #2563EB 100%)',
        padding: '80px 32px', textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, opacity: 0.05,
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px', pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '560px', margin: '0 auto' }}>
          <h2 style={{ fontWeight: '900', fontSize: '2.4rem', color: WHITE, letterSpacing: '-1px', marginBottom: '16px' }}>
            Ready to Build Your Software?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '32px' }}>
            Book a free 30-minute consultation. We will map out what needs to be built and give you a clear proposal with timeline and pricing.
          </p>
          <Link to="/contact" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: ORANGE, color: WHITE,
            borderRadius: '40px', padding: '14px 32px',
            fontWeight: '700', fontSize: '15px', textDecoration: 'none',
          }}>
            Get a Free Quote <ArrowRight size={16} />
          </Link>
        </div>
      </div>

    </div>
  )
}