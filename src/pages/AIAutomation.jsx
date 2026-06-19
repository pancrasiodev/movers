import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Globe, TrendingUp, BarChart2, Rocket, Bot, Workflow, BrainCircuit, MessageSquare } from 'lucide-react'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const WHITE = '#FFFFFF'
const DARK = '#0D1117'
const GREY = '#F9FAFB'
const MUTED = '#6B7280'

export default function AIAutomation() {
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
          <span style={{ color: DARK, fontWeight: '600' }}>AI Automation</span>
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
              AI AUTOMATION{' '}
              <span style={{ color: '#D1D5DB' }}>THAT SAVES TIME AND CUTS OPERATIONAL COSTS</span>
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
          background: 'linear-gradient(135deg, #F0FDF4 0%, #BBF7D0 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ textAlign: 'center', color: 'rgba(22,163,74,0.4)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🤖</div>
            <div style={{ fontWeight: '600', fontSize: '14px' }}>AI Automation Hero Image</div>
          </div>
        </div>

        {/* About split */}
        <div className="row g-5 mb-5" style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '80px' }}>
          <div className="col-lg-5">
            <h2 style={{
              fontSize: '1.3rem', fontWeight: '900',
              color: DARK, lineHeight: 1.5,
            }}>
              REPETITIVE TASKS ARE EXPENSIVE. WE HELP YOU IDENTIFY WHERE AI CAN SAVE TIME AND MONEY.
            </h2>
          </div>
          <div className="col-lg-7">
            <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.9, marginBottom: '16px' }}>
              Bluegift Digital builds practical AI automation solutions for businesses across Africa and beyond — automated workflows, smart lead handling, AI-assisted customer support, and intelligent reporting. We focus on implementations that work, not experiments.
            </p>
            <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.9 }}>
              Before we build anything, we map out your operations and identify where automation will have the biggest impact. Then we build it properly.
            </p>

            {/* Proof stats */}
            <div className="d-flex gap-4 mt-4 flex-wrap">
              {[
                ['80%', 'Avg time saved on repetitive tasks'],
                ['24/7', 'Automated support coverage'],
                ['50+', 'Workflows automated'],
              ].map(([num, label]) => (
                <div key={label} style={{
                  background: GREY, borderRadius: '12px',
                  padding: '16px 20px', border: '1px solid #f0f0f0',
                }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: '900', color: BLUE, letterSpacing: '-1px', lineHeight: 1 }}>{num}</div>
                  <div style={{ fontSize: '12px', color: MUTED, marginTop: '4px', maxWidth: '140px', lineHeight: 1.4 }}>{label}</div>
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
            HOW WE IDENTIFY AND IMPLEMENT AI AUTOMATION FOR YOUR BUSINESS.
          </h2>

          <div className="row g-3">
            {[
              {
                num: '01',
                title: 'Operations Audit',
                desc: 'We map out your current workflows and identify the repetitive, time-consuming tasks that are costing you money and slowing your team down.',
              },
              {
                num: '02',
                title: 'Solution Design',
                desc: 'We design the automation solution — choosing the right tools and approach for your specific situation. No over-engineering, no unnecessary complexity.',
              },
              {
                num: '03',
                title: 'Build and Integrate',
                desc: 'We build and integrate the automation into your existing systems. We connect to your CRM, email, WhatsApp, databases, or whatever tools you already use.',
              },
              {
                num: '04',
                title: 'Test and Hand Over',
                desc: 'We test thoroughly and train your team on how to use and manage the automation. Then we provide ongoing support to keep everything running smoothly.',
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
            DISCOVER OUR AI AUTOMATION SOLUTIONS
          </h2>

          {[
            {
              tag: 'WORKFLOW AUTOMATION',
              title: 'AUTOMATE REPETITIVE WORKFLOWS AND FREE YOUR TEAM TO FOCUS ON WHAT MATTERS',
              desc: 'We identify and automate the manual, repetitive tasks that slow your team down — data entry, notifications, approvals, report generation, and more. Using tools like Make, Zapier, and custom scripts.',
              capabilities: ['MAKE.COM', 'ZAPIER', 'CUSTOM SCRIPTS', 'API INTEGRATIONS'],
              imgIcon: '⚡',
              imgBg: 'linear-gradient(135deg, #1e3a5f, #2563EB)',
            },
            {
              tag: 'SMART LEAD HANDLING',
              title: 'NEVER MISS A LEAD WITH AUTOMATED INQUIRY MANAGEMENT',
              desc: 'We build automated lead capture, routing, and follow-up systems — so every inquiry gets a fast, appropriate response. We have built inquiry systems that reduced response time from days to hours.',
              capabilities: ['LEAD CAPTURE FORMS', 'AUTO ROUTING', 'FOLLOW-UP SEQUENCES', 'CRM INTEGRATION'],
              imgIcon: '🎯',
              imgBg: 'linear-gradient(135deg, #1B5DA4, #1e3a5f)',
            },
            {
              tag: 'AI CUSTOMER SUPPORT',
              title: 'PROVIDE 24/7 CUSTOMER SUPPORT WITHOUT ADDING HEADCOUNT',
              desc: 'We build AI-assisted customer support systems — chatbots, automated FAQ responses, and intelligent ticket routing — that handle common queries automatically and escalate complex ones to your team.',
              capabilities: ['CHATBOTS', 'FAQ AUTOMATION', 'TICKET ROUTING', 'WHATSAPP INTEGRATION'],
              imgIcon: '💬',
              imgBg: 'linear-gradient(135deg, #2563EB, #1e3a5f)',
            },
            {
              tag: 'INTELLIGENT REPORTING',
              title: 'GET AUTOMATED INSIGHTS AND REPORTS WITHOUT MANUAL DATA CRUNCHING',
              desc: 'We build automated reporting systems that pull data from your tools and deliver clear, actionable insights — daily, weekly, or monthly — straight to your inbox or dashboard.',
              capabilities: ['AUTOMATED REPORTS', 'DASHBOARD INTEGRATION', 'DATA PIPELINES', 'EMAIL DELIVERY'],
              imgIcon: '📊',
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
                Why Choose Bluegift for AI Automation?
              </h2>
            </div>
            <div className="col-lg-6">
              <p style={{ color: MUTED, fontSize: '0.9rem', lineHeight: 1.8, maxWidth: '380px' }}>
                We build practical automation that works — not experimental tech that looks good in demos.
              </p>
            </div>
          </div>

          <div className="row g-3">
            {[
              {
                icon: <Bot size={20} color={BLUE} />,
                title: 'Practical, Not Experimental',
                desc: 'We only implement automation that has a clear, measurable impact on your operations. No AI for the sake of AI.',
              },
              {
                icon: <Workflow size={20} color={BLUE} />,
                title: 'End-to-End Implementation',
                desc: 'We handle everything — scoping, building, testing, and training your team. You get a working solution, not a prototype.',
              },
              {
                icon: <Globe size={20} color={BLUE} />,
                title: 'Built for African Businesses',
                desc: 'We understand the tools and platforms used in Kenya, Somalia, and East Africa — and build automation that integrates with them.',
              },
              {
                icon: <BrainCircuit size={20} color={BLUE} />,
                title: 'AI That Learns',
                desc: 'We build systems that improve over time — getting smarter as they process more data and interactions.',
              },
              {
                icon: <MessageSquare size={20} color={BLUE} />,
                title: 'WhatsApp Integration',
                desc: 'We integrate with WhatsApp Business API for automated messaging, lead follow-up, and customer support in the channels your customers actually use.',
              },
              {
                icon: <Zap size={20} color={BLUE} />,
                title: 'Fast ROI',
                desc: 'Most automation implementations pay for themselves within the first few months through time saved and leads not missed.',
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
            Ready to Automate Your Business?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '32px' }}>
            Book a free automation consultation. We will map your operations and identify where AI can save you the most time and money.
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