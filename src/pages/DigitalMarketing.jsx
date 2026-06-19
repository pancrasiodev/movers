import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Zap, Globe, TrendingUp, BarChart2, Rocket, Target, Mail, Users } from 'lucide-react'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const WHITE = '#FFFFFF'
const DARK = '#0D1117'
const GREY = '#F9FAFB'
const MUTED = '#6B7280'

export default function DigitalMarketing() {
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
          <span style={{ color: DARK, fontWeight: '600' }}>Digital Marketing</span>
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
              DIGITAL MARKETING{' '}
              <span style={{ color: '#D1D5DB' }}>TIED TO REAL BUSINESS OUTCOMES</span>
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
          background: 'linear-gradient(135deg, #FFF7ED 0%, #FED7AA 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ textAlign: 'center', color: 'rgba(249,115,22,0.4)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>📣</div>
            <div style={{ fontWeight: '600', fontSize: '14px' }}>Digital Marketing Hero Image</div>
          </div>
        </div>

        {/* About split */}
        <div className="row g-5 mb-5" style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '80px' }}>
          <div className="col-lg-5">
            <h2 style={{
              fontSize: '1.3rem', fontWeight: '900',
              color: DARK, lineHeight: 1.5,
            }}>
              BEFORE ANY CAMPAIGN STARTS, WE AGREE ON WHAT SUCCESS LOOKS LIKE. THEN WE REPORT HONESTLY.
            </h2>
          </div>
          <div className="col-lg-7">
            <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.9, marginBottom: '16px' }}>
              Bluegift Digital runs paid search, social media, and email campaigns tied to real business outcomes — not vanity metrics. We work with businesses across Kenya, Somalia, the UK, and beyond to generate leads, drive traffic, and grow revenue.
            </p>
            <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.9 }}>
              If a campaign is not performing, you will hear it from us first. We adjust fast and report honestly on what is working and what is not.
            </p>

            {/* Proof stats */}
            <div className="d-flex gap-4 mt-4 flex-wrap">
              {[
                ['4x', 'Avg lead growth'],
                ['50+', 'Campaigns run'],
                ['8+', 'Countries served'],
              ].map(([num, label]) => (
                <div key={label} style={{
                  background: GREY, borderRadius: '12px',
                  padding: '16px 20px', border: '1px solid #f0f0f0',
                }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: '900', color: ORANGE, letterSpacing: '-1px', lineHeight: 1 }}>{num}</div>
                  <div style={{ fontSize: '12px', color: MUTED, marginTop: '4px' }}>{label}</div>
                </div>
              ))}
            </div>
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
            HOW WE RUN CAMPAIGNS THAT DELIVER MEASURABLE RESULTS.
          </h2>

          <div className="row g-3">
            {[
              {
                num: '01',
                title: 'Strategy and Goal Setting',
                desc: 'Before we spend a single shilling, we agree on what success looks like — leads, sales, traffic, or brand awareness. Strategy comes before tactics.',
              },
              {
                num: '02',
                title: 'Campaign Setup and Launch',
                desc: 'We set up your campaigns with proper tracking, audience targeting, and creative. Everything is tested before going live.',
              },
              {
                num: '03',
                title: 'Optimise and Scale',
                desc: 'We monitor performance daily and optimise — adjusting bids, audiences, and creative based on what the data tells us.',
              },
              {
                num: '04',
                title: 'Report and Review',
                desc: 'Monthly reports on real metrics. We review results with you, discuss what we learned, and plan the next month accordingly.',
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
            WHAT WE DO
          </p>
          <h2 style={{
            fontSize: '2rem', fontWeight: '900', color: WHITE,
            letterSpacing: '-1px', lineHeight: 1.2, marginBottom: '48px',
          }}>
            DISCOVER OUR DIGITAL MARKETING SERVICES
          </h2>

          {[
            {
              tag: 'PAID SEARCH',
              title: 'REACH CUSTOMERS WHO ARE ACTIVELY SEARCHING FOR WHAT YOU OFFER',
              desc: 'We run Google Ads campaigns that target the right keywords at the right time. Every campaign is built around your specific business goals — not generic templates.',
              capabilities: ['GOOGLE ADS', 'SEARCH CAMPAIGNS', 'SHOPPING ADS', 'REMARKETING'],
              imgIcon: '🔍',
              imgBg: 'linear-gradient(135deg, #1e3a5f, #2563EB)',
            },
            {
              tag: 'SOCIAL MEDIA',
              title: 'BUILD YOUR BRAND AND GENERATE LEADS ON SOCIAL PLATFORMS',
              desc: 'We manage Facebook, Instagram, LinkedIn, and TikTok campaigns — organic content, paid ads, and community management — tailored for African and global audiences.',
              capabilities: ['FACEBOOK ADS', 'INSTAGRAM', 'LINKEDIN', 'CONTENT CREATION'],
              imgIcon: '📱',
              imgBg: 'linear-gradient(135deg, #1B5DA4, #1e3a5f)',
            },
            {
              tag: 'EMAIL MARKETING',
              title: 'NURTURE LEADS AND RETAIN CUSTOMERS WITH EMAIL FUNNELS',
              desc: 'We build email sequences, newsletters, and automated funnels that keep your audience engaged. We use MailerLite and other platforms to segment audiences and deliver the right message at the right time.',
              capabilities: ['MAILERLITE', 'EMAIL FUNNELS', 'NEWSLETTERS', 'AUTOMATION'],
              imgIcon: '✉️',
              imgBg: 'linear-gradient(135deg, #2563EB, #1e3a5f)',
            },
            {
              tag: 'CONTENT MARKETING',
              title: 'CREATE CONTENT THAT ATTRACTS, ENGAGES AND CONVERTS',
              desc: 'We create blog posts, social content, video scripts, and lead magnets that build trust and drive traffic. Content that works for your audience — not generic filler.',
              capabilities: ['BLOG POSTS', 'SOCIAL CONTENT', 'VIDEO SCRIPTS', 'LEAD MAGNETS'],
              imgIcon: '✍️',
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

      {/* WHY CHOOSE */}
      <div style={{ background: WHITE, padding: '80px 0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px' }}>
          <div className="row align-items-end mb-5">
            <div className="col-lg-6">
              <h2 style={{ fontSize: '2rem', fontWeight: '900', color: DARK, letterSpacing: '-1px', lineHeight: 1.2 }}>
                Why Choose Bluegift for Digital Marketing?
              </h2>
            </div>
            <div className="col-lg-6">
              <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.8, maxWidth: '380px' }}>
                We tie every campaign to business outcomes — not impressions or followers.
              </p>
            </div>
          </div>

          <div className="row g-3">
            {[
              {
                icon: <Target size={20} color={BLUE} />,
                title: 'Goal-First Approach',
                desc: 'We agree on what success looks like before we start. Every decision is made with your goals in mind.',
              },
              {
                icon: <Globe size={20} color={BLUE} />,
                title: 'African Market Knowledge',
                desc: 'We understand how audiences in Kenya, Somalia, Uganda, and beyond consume content and respond to ads.',
              },
              {
                icon: <BarChart2 size={20} color={BLUE} />,
                title: 'Honest Reporting',
                desc: 'Monthly reports on real metrics — leads, conversions, cost per result. No vanity numbers.',
              },
              {
                icon: <Mail size={20} color={BLUE} />,
                title: 'Multi-Channel Expertise',
                desc: 'Paid search, social, email, and content — we handle all channels or just the ones that make sense for your business.',
              },
              {
                icon: <Users size={20} color={BLUE} />,
                title: 'Audience Segmentation',
                desc: 'We build detailed audience profiles and segment campaigns to reach the right people with the right message.',
              },
              {
                icon: <Zap size={20} color={BLUE} />,
                title: 'Fast Iteration',
                desc: 'We test, learn, and optimise quickly. No waiting months to see if something is working.',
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
            Ready to Grow Your Business Online?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '32px' }}>
            Book a free marketing consultation. We will review your current situation and tell you honestly what channels and strategies will work for your business.
          </p>
          <Link to="/contact" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: ORANGE, color: WHITE,
            borderRadius: '40px', padding: '14px 32px',
            fontWeight: '700', fontSize: '15px', textDecoration: 'none',
          }}>
            Get a Free Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </div>

    </div>
  )
}