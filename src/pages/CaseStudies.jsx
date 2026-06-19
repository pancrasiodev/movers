import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Phone, Clock, Gift, CheckCircle } from 'lucide-react'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const WHITE = '#FFFFFF'
const DARK = '#0D1117'
const GREY = '#F9FAFB'
const MUTED = '#6B7280'

const caseStudies = [
  {
    client: 'AIRMUJ',
    industry: 'Aviation & Transport',
    location: 'East Africa',
    tag: 'Web Design & Software',
    tagBg: '#EFF6FF', tagColor: BLUE,
    brief: 'Build an online presence for an airline that had none — and create a system to handle customer inquiries without adding headcount.',
    delivered: 'A full brand website, an integrated inquiry management system, and a multi-step contact form that routes and tracks requests automatically. Inquiry response time dropped from days to hours.',
    stats: [['90%', 'Faster inquiry response'], ['100%', 'Online presence built'], ['4 Weeks', 'Delivery timeline']],
    bg: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
    icon: '✈️',
    flip: false,
  },
  {
    client: 'Tabaarak ICT Solutions',
    industry: 'Technology & IT Services',
    location: 'Somalia',
    tag: 'SEO & Content Strategy',
    tagBg: '#F0FDF4', tagColor: '#16A34A',
    brief: 'Grow organic search visibility for a regional tech company going up against players with far bigger marketing budgets.',
    delivered: 'A content-led SEO strategy — 150+ optimised articles, technical fixes, and a targeted backlink campaign. Domain Rating grew from DR 0 to DR 30 in under 8 months.',
    stats: [['DR 30', 'Domain Rating achieved'], ['150+', 'Articles published'], ['8 Months', 'Time to results']],
    bg: 'linear-gradient(135deg, #F0FDF4, #BBF7D0)',
    icon: '💻',
    flip: true,
  },
  {
    client: 'Eye Solutions Opticians',
    industry: 'Healthcare & Medical',
    location: 'Kenya',
    tag: 'Web Design & Software',
    tagBg: '#FFF7ED', tagColor: ORANGE,
    brief: 'Redesign their online presence and build an appointment reminder system to reduce no-shows and improve patient communication.',
    delivered: 'A modern WordPress website with a full admin panel for appointment management, automated SMS/email reminders, and analytics dashboard.',
    stats: [['40%', 'Reduction in no-shows'], ['3x', 'Online bookings increase'], ['3 Weeks', 'Delivery timeline']],
    bg: 'linear-gradient(135deg, #FFF7ED, #FED7AA)',
    icon: '👁️',
    flip: false,
  },
  {
    client: 'CJ Smart Finance',
    industry: 'Financial Services & Fintech',
    location: 'Kenya',
    tag: 'Custom Software',
    tagBg: '#F5F3FF', tagColor: '#7C3AED',
    brief: 'Build an NSE investing education platform with M-Pesa payment integration, course access gating, and ebook delivery.',
    delivered: 'A Node.js/MySQL platform with PayHero M-Pesa STK push integration, course purchase gating, ebook delivery route, and a custom reader page.',
    stats: [['M-Pesa', 'Payments integrated'], ['5+', 'Courses launched'], ['6 Weeks', 'Delivery timeline']],
    bg: 'linear-gradient(135deg, #F5F3FF, #DDD6FE)',
    icon: '📈',
    flip: true,
  },
  {
    client: 'Spot Finder',
    industry: 'Technology & SaaS',
    location: 'Kenya',
    tag: 'Web Design & Development',
    tagBg: '#EFF6FF', tagColor: BLUE,
    brief: 'Build a marketing website for a Nairobi parking app ahead of their Google Play and App Store launch.',
    delivered: 'A 4-page React marketing website with Bootstrap, EmailJS contact form, Google Translate, WordPress headless blog integration, and full SPA deployment on cPanel.',
    stats: [['4 Pages', 'Built & deployed'], ['2 Stores', 'App store ready'], ['2 Weeks', 'Delivery timeline']],
    bg: 'linear-gradient(135deg, #EFF6FF, #BFDBFE)',
    icon: '🚗',
    flip: false,
  },
  {
    client: 'Your Business Here',
    industry: 'Your Industry',
    location: 'Your Location',
    tag: 'Your Service',
    tagBg: GREY, tagColor: MUTED,
    brief: 'One sentence describing the core challenge your business faced.',
    delivered: 'Specific solution and measurable outcome delivered by Bluegift Digital.',
    stats: [['X%', 'Key metric one'], ['X+', 'Key metric two'], ['X Weeks', 'Timeline']],
    bg: 'linear-gradient(135deg, #F9FAFB, #F3F4F6)',
    icon: '🏢',
    flip: true,
  },
]

export default function CaseStudies() {
  return (
    <div style={{ background: WHITE }}>

      {/* ── HERO ── */}
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '120px 32px 60px' }}>

        {/* Breadcrumb */}
        <div className="d-flex align-items-center gap-2 mb-4" style={{ fontSize: '13px', color: MUTED }}>
          <Link to="/" style={{ color: MUTED, textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <span style={{ color: DARK, fontWeight: '600' }}>Case Studies</span>
        </div>

        {/* Split header */}
        <div className="row align-items-end mb-5">
          <div className="col-lg-6">
            <div className="d-inline-flex align-items-center gap-2 mb-3" style={{
              background: '#EFF6FF', borderRadius: '20px',
              padding: '6px 16px', border: '1px solid #BFDBFE',
            }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
              <span style={{ fontSize: '12px', fontWeight: '600', color: BLUE }}>WORK WE'RE PROUD OF</span>
            </div>
            <h1 style={{
              fontSize: '3rem', fontWeight: '900',
              color: DARK, letterSpacing: '-1.5px', lineHeight: 1.1,
            }}>
              Results Over Claims
            </h1>
          </div>
          <div className="col-lg-6">
            <p style={{ color: MUTED, fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '400px', marginBottom: '20px' }}>
              Real projects, real results. Here's what we've built for businesses across Africa and beyond — and what happened after.
            </p>
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: BLUE, color: WHITE,
              borderRadius: '40px', padding: '11px 24px',
              fontWeight: '700', fontSize: '14px', textDecoration: 'none',
            }}>
              Start Your Project <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div className="row g-4 mb-5" style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '48px' }}>
          {[
            ['50+', 'Projects Delivered'],
            ['8+', 'Countries Served'],
            ['7+', 'Industries'],
            ['98%', 'Client Satisfaction'],
          ].map(([num, label]) => (
            <div className="col-md-3 col-6" key={label}>
              <div style={{ fontSize: '2.8rem', fontWeight: '900', color: DARK, letterSpacing: '-2px', lineHeight: 1, marginBottom: '6px' }}>{num}</div>
              <div style={{ fontSize: '0.85rem', color: MUTED }}>{label}</div>
            </div>
          ))}
        </div>

      </div>

      {/* ── CASE STUDIES ── */}
      <div style={{ background: GREY, padding: '80px 0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px' }}>

          <div className="d-flex flex-column gap-4">
            {caseStudies.map(({ client, industry, location, tag, tagBg, tagColor, brief, delivered, stats, bg, icon, flip }, i) => (
              <div key={i} className="row g-0" style={{
                background: WHITE, borderRadius: '20px',
                overflow: 'hidden', border: '1px solid #f0f0f0',
                flexDirection: flip ? 'row-reverse' : 'row',
              }}>

                {/* Image side */}
                <div className={`col-md-5 ${flip ? 'order-md-2' : 'order-md-1'}`} style={{ minHeight: '300px' }}>
                  <div style={{
                    height: '100%', minHeight: '300px',
                    background: bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexDirection: 'column', gap: '8px',
                    color: 'rgba(0,0,0,0.25)', fontSize: '13px', fontWeight: '600',
                  }}>
                    <div style={{ fontSize: '48px' }}>{icon}</div>
                    <div>{client}</div>
                  </div>
                </div>

                {/* Content side */}
                <div className={`col-md-7 ${flip ? 'order-md-1' : 'order-md-2'}`} style={{ padding: '36px' }}>
                  <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                    <h3 style={{ fontWeight: '900', fontSize: '1.3rem', color: DARK, margin: 0 }}>{client}</h3>
                    <span style={{ background: tagBg, color: tagColor, borderRadius: '20px', padding: '4px 12px', fontSize: '11px', fontWeight: '700' }}>
                      {tag}
                    </span>
                  </div>

                  <div className="d-flex gap-2 mb-4">
                    <span style={{ background: GREY, color: MUTED, borderRadius: '20px', padding: '3px 10px', fontSize: '11px', fontWeight: '600' }}>{industry}</span>
                    <span style={{ background: GREY, color: MUTED, borderRadius: '20px', padding: '3px 10px', fontSize: '11px', fontWeight: '600' }}>{location}</span>
                  </div>

                  <div className="row g-3 mb-4">
                    <div className="col-6">
                      <div className="d-flex align-items-center gap-1 mb-1">
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: ORANGE, display: 'inline-block' }} />
                        <span style={{ fontSize: '12px', fontWeight: '700', color: DARK }}>Challenge</span>
                      </div>
                      <p style={{ color: MUTED, fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>{brief}</p>
                    </div>
                    <div className="col-6">
                      <div className="d-flex align-items-center gap-1 mb-1">
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: BLUE, display: 'inline-block' }} />
                        <span style={{ fontSize: '12px', fontWeight: '700', color: DARK }}>What We Delivered</span>
                      </div>
                      <p style={{ color: MUTED, fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>{delivered}</p>
                    </div>
                  </div>

                  <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '20px' }}>
                    <div className="row g-3">
                      {stats.map(([num, label]) => (
                        <div className="col-4" key={label}>
                          <div style={{ fontSize: '1.3rem', fontWeight: '900', color: DARK, letterSpacing: '-0.5px', lineHeight: 1 }}>{num}</div>
                          <div style={{ fontSize: '11px', color: MUTED, marginTop: '4px', lineHeight: 1.4 }}>{label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{
        background: 'linear-gradient(135deg, #0D1117 0%, #1e3a5f 60%, #2563EB 100%)',
        padding: '80px 32px', position: 'relative', overflow: 'hidden',
      }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, opacity: 0.05,
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px', pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 1 }}>
          <div style={{ background: WHITE, borderRadius: '24px', overflow: 'hidden' }}>
            <div className="row g-0">

              {/* LEFT */}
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

              {/* RIGHT */}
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