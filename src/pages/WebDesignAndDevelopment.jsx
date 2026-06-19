import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Zap, Globe, TrendingUp, BarChart2, Rocket } from 'lucide-react'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const WHITE = '#FFFFFF'
const DARK = '#0D1117'
const GREY = '#F9FAFB'
const MUTED = '#6B7280'

export default function WebDesignAndDevelopment() {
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
          <span style={{ color: DARK, fontWeight: '600' }}>Web Design and Development</span>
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
              WEBSITE DESIGN,{' '}
              <span style={{ color: '#D1D5DB' }}>DEVELOPMENT AND DIGITAL PRESENCE</span>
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
          background: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ textAlign: 'center', color: 'rgba(37,99,235,0.4)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🖼️</div>
            <div style={{ fontWeight: '600', fontSize: '14px' }}>Service Hero Image</div>
          </div>
        </div>

        {/* About split */}
        <div className="row g-5 mb-5" style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '80px' }}>
          <div className="col-lg-5">
            <h2 style={{
              fontSize: '1.3rem', fontWeight: '900',
              color: DARK, lineHeight: 1.5,
            }}>
              WHAT WE BUILD IS ALWAYS SOMETHING THAT WORKS FOR YOUR BUSINESS, NOT A GENERIC TEMPLATE.
            </h2>
          </div>
          <div className="col-lg-7">
            <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.9, marginBottom: '16px' }}>
              Bluegift Digital is a results-driven web design and development agency serving businesses across Kenya, Africa, and beyond. We have worked with 50+ clients, each project crafted specifically for their audience and goals.
            </p>
            <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.9 }}>
              We build on WordPress, WooCommerce, and custom stacks — always choosing the right tool for the job, not the easiest one for us.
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
            THE LATEST THINKING AND PROCESS FOR WEBSITES THAT WORK.
          </h2>

          <div className="row g-3">
            {[
              {
                num: '01',
                title: 'Discovery and Strategy',
                desc: 'We start by understanding your business, your customers, and what success looks like. This shapes everything — the structure, the content, the design direction.',
              },
              {
                num: '02',
                title: 'Design and Development',
                desc: 'With a clear strategy in place, our creative team produces stunning designs — crafting captivating layouts and developing functional solutions.',
              },
              {
                num: '03',
                title: 'Review and Refinement',
                desc: 'Once the design is approved, our development team takes over. We build with clean code, performance in mind, and iterate based on your feedback.',
              },
              {
                num: '04',
                title: 'Launch and Support',
                desc: 'Rigorous testing, then launch. After your approval, we deploy to live and provide ongoing support — addressing queries and ensuring your project continues to thrive.',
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
            OUR SERVICES
          </p>
          <h2 style={{
            fontSize: '2rem', fontWeight: '900', color: WHITE,
            letterSpacing: '-1px', lineHeight: 1.2, marginBottom: '48px',
          }}>
            DISCOVER OUR COMPREHENSIVE WEB DESIGN SERVICES
          </h2>

          {[
            {
              tag: 'WEBSITE DESIGN',
              title: 'CREATE WEBSITES THAT CONVERT VISITORS INTO CUSTOMERS',
              desc: 'Stand out online with our website design service. We create stunning, user-friendly websites that captivate your audience and drive results. From modern aesthetics to intuitive navigation, we help you make a lasting impression.',
              capabilities: ['UI/UX DESIGN', 'CONVERSION OPTIMISATION'],
              imgIcon: '🎨',
              imgBg: 'linear-gradient(135deg, #1e3a5f, #2563EB)',
            },
            {
              tag: 'WEB DEVELOPMENT',
              title: 'BRING YOUR IDEAS TO LIFE WITH EXPERT WEB DEVELOPMENT',
              desc: 'Our skilled developers craft compelling digital experiences with clean code, robust architecture, and attention to every detail. We turn your vision into a high-performing website.',
              capabilities: ['WORDPRESS', 'WOOCOMMERCE', 'CUSTOM BUILDS'],
              imgIcon: '💻',
              imgBg: 'linear-gradient(135deg, #1B5DA4, #1e3a5f)',
            },
            {
              tag: 'ECOMMERCE',
              title: 'TRANSFORM YOUR BUSINESS WITH A POWERFUL ONLINE STORE',
              desc: 'We build WooCommerce and custom ecommerce solutions that are fast, secure, and optimised for conversions — with M-Pesa and payment gateway integrations built in.',
              capabilities: ['WOOCOMMERCE', 'M-PESA INTEGRATION', 'PRODUCT MANAGEMENT'],
              imgIcon: '🛒',
              imgBg: 'linear-gradient(135deg, #2563EB, #1e3a5f)',
            },
            {
              tag: 'MAINTENANCE',
              title: 'KEEP YOUR WEBSITE SECURE, FAST AND UP TO DATE',
              desc: 'We provide ongoing website maintenance and support — security monitoring, backups, updates, and content changes on monthly retainer plans. You focus on your business, we keep the lights on.',
              capabilities: ['SECURITY MONITORING', 'BACKUPS', 'CONTENT UPDATES'],
              imgIcon: '🔒',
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
                Why Choose Bluegift for Web Design?
              </h2>
            </div>
            <div className="col-lg-6">
              <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.8, maxWidth: '380px' }}>
                We do not just build websites — we build digital assets that work hard for your business 24/7.
              </p>
            </div>
          </div>

          <div className="row g-3">
            {[
              {
                icon: <Globe size={20} color={BLUE} />,
                title: 'Built for African Markets',
                desc: 'We understand local payment systems, mobile-first users, and what converts in East African markets.',
              },
              {
                icon: <Zap size={20} color={BLUE} />,
                title: 'Fast Delivery',
                desc: 'Most websites are delivered within 2 to 4 weeks of kickoff, without compromising on quality.',
              },
              {
                icon: <TrendingUp size={20} color={BLUE} />,
                title: 'SEO-Ready from Day One',
                desc: 'Every website we build is optimised for search engines — clean code, fast loading, proper structure.',
              },
              {
                icon: <CheckCircle size={20} color={BLUE} />,
                title: 'Ongoing Support',
                desc: 'We do not disappear after launch. Monthly maintenance retainers keep your site secure and updated.',
              },
              {
                icon: <BarChart2 size={20} color={BLUE} />,
                title: 'Measurable Results',
                desc: 'We track what matters — traffic, leads, conversions — and report honestly on performance.',
              },
              {
                icon: <Rocket size={20} color={BLUE} />,
                title: 'Scalable Architecture',
                desc: 'Your website grows with your business. We build with the future in mind from the very first line of code.',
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
            Ready to Build Your Website?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '32px' }}>
            Book a free 30-minute consultation. No sales pitch — just an honest conversation about what you need and how we can help.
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