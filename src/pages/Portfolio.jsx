import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const WHITE = '#FFFFFF'
const DARK = '#0D1117'
const GREY = '#F9FAFB'
const MUTED = '#6B7280'

const projects = [
  {
    title: 'AIRMUJ Website',
    category: 'Web Design',
    subcategory: 'Aviation & Transport',
    location: 'East Africa',
    image: null,
    bg: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
    link: 'https://airmuj.com',
    tags: ['WordPress', 'Custom Design'],
  },
  {
    title: 'Tabaarak ICT Solutions',
    category: 'SEO',
    subcategory: 'Technology & IT',
    location: 'Somalia',
    image: null,
    bg: 'linear-gradient(135deg, #F0FDF4, #BBF7D0)',
    link: 'https://tabaarak.com',
    tags: ['SEO', 'Content Strategy'],
  },
  {
    title: 'Eye Solutions Opticians',
    category: 'Web Design',
    subcategory: 'Healthcare',
    location: 'Kenya',
    image: null,
    bg: 'linear-gradient(135deg, #FFF7ED, #FED7AA)',
    link: '#',
    tags: ['WordPress', 'Booking System'],
  },
  {
    title: 'CJ Smart Finance',
    category: 'Software',
    subcategory: 'Fintech',
    location: 'Kenya',
    image: null,
    bg: 'linear-gradient(135deg, #F5F3FF, #DDD6FE)',
    link: 'https://app.cjsmartfinance.com',
    tags: ['Node.js', 'MySQL', 'M-Pesa'],
  },
  {
    title: 'Davitech Auto Parts',
    category: 'Web Design',
    subcategory: 'E-commerce',
    location: 'Kenya',
    image: null,
    bg: 'linear-gradient(135deg, #ECFDF5, #A7F3D0)',
    link: 'https://davitechauto.co.ke',
    tags: ['WooCommerce', 'SEO'],
  },
  {
    title: 'Spot Finder App',
    category: 'Software',
    subcategory: 'Technology & SaaS',
    location: 'Kenya',
    image: null,
    bg: 'linear-gradient(135deg, #EFF6FF, #BFDBFE)',
    link: 'https://spotfinder.co.ke',
    tags: ['React', 'Mobile App'],
  },
  {
    title: 'ChatPesa',
    category: 'Software',
    subcategory: 'Fintech',
    location: 'Kenya',
    image: null,
    bg: 'linear-gradient(135deg, #FEF9C3, #FDE68A)',
    link: '#',
    tags: ['React', 'Capacitor', 'Android'],
  },
  {
    title: 'Mora Wear',
    category: 'Web Design',
    subcategory: 'E-commerce',
    location: 'Kenya',
    image: null,
    bg: 'linear-gradient(135deg, #FCE7F3, #FBCFE8)',
    link: '#',
    tags: ['WooCommerce', 'Custom Plugin'],
  },
  {
    title: 'Ngemi CIA UK',
    category: 'Digital Marketing',
    subcategory: 'Professional Services',
    location: 'UK',
    image: null,
    bg: 'linear-gradient(135deg, #F0F9FF, #BAE6FD)',
    link: '#',
    tags: ['SEO', 'Social Media'],
  },
]

const tabs = ['All', 'Web Design', 'Software', 'SEO', 'Digital Marketing']

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('All')
  const [visibleCount, setVisibleCount] = useState(6)

  const filtered = activeTab === 'All'
    ? projects
    : projects.filter(p => p.category === activeTab)

  const visible = filtered.slice(0, visibleCount)

  return (
    <div style={{ background: WHITE }}>

      {/* ── HERO ── */}
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '120px 32px 60px' }}>

        {/* Breadcrumb */}
        <div className="d-flex align-items-center gap-2 mb-4" style={{ fontSize: '13px', color: MUTED }}>
          <Link to="/" style={{ color: MUTED, textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <span style={{ color: DARK, fontWeight: '600' }}>Portfolio</span>
        </div>

        {/* Split header */}
        <div className="row align-items-end mb-5">
          <div className="col-lg-6">
            <h1 style={{
              fontSize: '3rem', fontWeight: '900',
              color: DARK, letterSpacing: '-1.5px', lineHeight: 1.1,
            }}>
              Featured Works
            </h1>
          </div>
          <div className="col-lg-6">
            <p style={{ color: MUTED, fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '400px', marginBottom: '20px' }}>
              Real projects, real results. Here's a selection of work we're proud to have delivered for clients across Africa and beyond.
            </p>
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: BLUE, color: WHITE,
              borderRadius: '40px', padding: '11px 24px',
              fontWeight: '700', fontSize: '14px', textDecoration: 'none',
            }}>
              Start a Project <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div className="row g-4 mb-5" style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '48px' }}>
          {[
            ['50+', 'Projects Delivered'],
            ['8+', 'Countries'],
            ['7+', 'Industries'],
            ['98%', 'Client Satisfaction'],
          ].map(([num, label]) => (
            <div className="col-md-3 col-6" key={label}>
              <div style={{ fontSize: '2.8rem', fontWeight: '900', color: DARK, letterSpacing: '-2px', lineHeight: 1, marginBottom: '6px' }}>{num}</div>
              <div style={{ fontSize: '0.85rem', color: MUTED }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="d-flex gap-2 flex-wrap mb-5">
          {tabs.map(tab => (
            <button key={tab} onClick={() => { setActiveTab(tab); setVisibleCount(6) }} style={{
              background: activeTab === tab ? DARK : WHITE,
              color: activeTab === tab ? WHITE : DARK,
              border: `1.5px solid ${activeTab === tab ? DARK : '#e5e7eb'}`,
              borderRadius: '40px', padding: '8px 20px',
              fontSize: '13px', fontWeight: '600',
              cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { if (activeTab !== tab) { e.currentTarget.style.borderColor = DARK } }}
              onMouseLeave={e => { if (activeTab !== tab) { e.currentTarget.style.borderColor = '#e5e7eb' } }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Portfolio grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
          marginBottom: '40px',
        }}>
          {visible.map((project, i) => (
            <div key={i} style={{
              borderRadius: '20px', overflow: 'hidden',
              border: '1px solid #f0f0f0',
              background: WHITE,
              transition: 'transform 0.2s, box-shadow 0.2s',
              position: 'relative',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>

              {/* Image area */}
              <div style={{
                height: '260px',
                background: project.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', overflow: 'hidden',
              }}>
                {project.image
                  ? <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <div style={{ textAlign: 'center', color: 'rgba(0,0,0,0.2)', fontSize: '13px', fontWeight: '600' }}>
                    <div style={{ fontSize: '40px', marginBottom: '8px' }}>🖼️</div>
                    {project.title}
                  </div>
                }

                {/* External link button */}
                <a href={project.link} target="_blank" rel="noreferrer" style={{
                  position: 'absolute', top: '16px', right: '16px',
                  width: '36px', height: '36px', borderRadius: '50%',
                  background: WHITE, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                  textDecoration: 'none',
                }}>
                  <ExternalLink size={14} color={DARK} />
                </a>
              </div>

              {/* Info */}
              <div style={{ padding: '20px 24px' }}>
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <div className="d-flex gap-2 flex-wrap">
                    <span style={{
                      background: '#EFF6FF', color: BLUE,
                      borderRadius: '20px', padding: '3px 10px',
                      fontSize: '11px', fontWeight: '700',
                    }}>{project.category}</span>
                    <span style={{
                      background: GREY, color: MUTED,
                      borderRadius: '20px', padding: '3px 10px',
                      fontSize: '11px', fontWeight: '600',
                    }}>{project.location}</span>
                  </div>
                </div>
                <h3 style={{ fontWeight: '800', fontSize: '1rem', color: DARK, marginBottom: '8px' }}>{project.title}</h3>
                <p style={{ color: MUTED, fontSize: '0.82rem', marginBottom: '12px' }}>{project.subcategory}</p>
                <div className="d-flex gap-2 flex-wrap">
                  {project.tags.map(tag => (
                    <span key={tag} style={{
                      background: GREY, color: DARK,
                      borderRadius: '20px', padding: '4px 10px',
                      fontSize: '11px', fontWeight: '600',
                      border: '1px solid #e5e7eb',
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load more */}
        {visibleCount < filtered.length && (
          <div className="text-center mb-5">
            <button onClick={() => setVisibleCount(v => v + 4)} style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: WHITE, color: DARK,
              border: '1.5px solid #e5e7eb',
              borderRadius: '40px', padding: '12px 28px',
              fontWeight: '700', fontSize: '14px',
              cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = DARK; e.currentTarget.style.color = WHITE; e.currentTarget.style.borderColor = DARK }}
              onMouseLeave={e => { e.currentTarget.style.background = WHITE; e.currentTarget.style.color = DARK; e.currentTarget.style.borderColor = '#e5e7eb' }}>
              Load More <ArrowRight size={14} />
            </button>
          </div>
        )}

      </div>

      {/* ── CTA ── */}
      <div style={{
        background: 'linear-gradient(135deg, #0D1117 0%, #1e3a5f 60%, #2563EB 100%)',
        padding: '80px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, opacity: 0.05,
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px', pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '560px', margin: '0 auto' }}>
          <h2 style={{ fontWeight: '900', fontSize: '2.4rem', color: WHITE, letterSpacing: '-1px', marginBottom: '16px' }}>
            Ready to be our next success story?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '32px' }}>
            Let's build something great together. Book a free consultation and tell us about your project.
          </p>
          <Link to="/contact" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: ORANGE, color: WHITE,
            borderRadius: '40px', padding: '14px 32px',
            fontWeight: '700', fontSize: '15px', textDecoration: 'none',
          }}>
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>
      </div>

    </div>
  )
}