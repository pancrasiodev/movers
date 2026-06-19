import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const DARK = '#0D1117'
const WHITE = '#FFFFFF'
const MUTED = '#6B7280'
const GREY = '#F9FAFB'

export default function Footer() {
  return (
    <footer style={{ background: GREY, borderTop: '1px solid #f0f0f0' }}>

      {/* Main footer */}
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '60px 32px 40px' }}>
        <div className="row g-5">

          {/* Col 1 — Logo + tagline */}
          <div className="col-lg-3">
            <Link to="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: '16px' }}>
              <img
                src="/images/Logo-New.png"
                alt="Bluegift Digital"
                style={{ height: '36px', width: 'auto' }}
              />
            </Link>
            <p style={{ color: MUTED, fontSize: '0.85rem', lineHeight: 1.8, maxWidth: '220px' }}>
              A results-driven digital agency helping businesses across Africa and beyond build, rank, and grow online.
            </p>
          </div>

          {/* Col 2 — Company */}
          <div className="col-lg-2">
            <h4 style={{ fontWeight: '700', fontSize: '0.9rem', color: DARK, marginBottom: '20px' }}>Company</h4>
            <div className="d-flex flex-column gap-3">
              {[
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Portfolio', path: '/portfolio' },
                { label: 'Case Studies', path: '/case-studies' },
                { label: 'Blog', path: '/blog' },
                { label: 'Contact', path: '/contact' },
              ].map(({ label, path }) => (
                <Link key={label} to={path} style={{
                  color: MUTED, fontSize: '0.85rem',
                  textDecoration: 'none', transition: 'color 0.2s',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = DARK}
                  onMouseLeave={e => e.currentTarget.style.color = MUTED}>
                  {label} <span style={{ fontSize: '10px' }}>↗</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Col 3 — Services */}
          <div className="col-lg-2">
            <h4 style={{ fontWeight: '700', fontSize: '0.9rem', color: DARK, marginBottom: '20px' }}>Services</h4>
            <div className="d-flex flex-column gap-3">
              {[
                { label: 'Website Design', path: '/services/web-development' },
                { label: 'Web Development', path: '/services/web-development' },
                { label: 'Custom Software', path: '/services/software-development' },
                { label: 'SEO', path: '/services/seo' },
                { label: 'Digital Marketing', path: '/services/digital-marketing' },
                { label: 'AI Automation', path: '/services/ai-automation' },
              ].map(({ label, path }) => (
                <Link key={label} to={path} style={{
                  color: MUTED, fontSize: '0.85rem',
                  textDecoration: 'none', transition: 'color 0.2s',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = DARK}
                  onMouseLeave={e => e.currentTarget.style.color = MUTED}>
                  {label} <span style={{ fontSize: '10px' }}>↗</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Col 4 — Socials */}
          <div className="col-lg-2">
            <h4 style={{ fontWeight: '700', fontSize: '0.9rem', color: DARK, marginBottom: '20px' }}>Socials</h4>
            <div className="d-flex flex-column gap-3">
              {[
                {
                  label: 'LinkedIn', url: 'https://linkedin.com',
                  icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
                },
                {
                  label: 'Twitter/X', url: 'https://twitter.com',
                  icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
                },
                {
                  label: 'Facebook', url: 'https://facebook.com',
                  icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
                },
                {
                  label: 'Instagram', url: 'https://instagram.com',
                  icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
                },
              ].map(({ label, url, icon }) => (
                <a key={label} href={url} target="_blank" rel="noreferrer" style={{
                  color: MUTED, fontSize: '0.85rem',
                  textDecoration: 'none', transition: 'color 0.2s',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = DARK}
                  onMouseLeave={e => e.currentTarget.style.color = MUTED}>
                  {icon} {label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 5 — Newsletter */}
          <div className="col-lg-3">
            <h4 style={{ fontWeight: '700', fontSize: '0.9rem', color: DARK, marginBottom: '12px' }}>Newsletter</h4>
            <p style={{ color: MUTED, fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '16px' }}>
              Receive digital marketing tips, exclusive discounts and early access to new services.
            </p>
            <div style={{
              display: 'flex', alignItems: 'center',
              background: WHITE, border: '1px solid #e5e7eb',
              borderRadius: '10px',
              padding: '4px',
              gap: '8px',
            }}>
              <Mail size={15} color={MUTED} style={{ flexShrink: 0, marginLeft: '8px' }} />
              <input
                type="email"
                placeholder="Enter your email..."
                style={{
                  flex: 1, border: 'none', outline: 'none',
                  fontSize: '13px', color: DARK, background: 'transparent',
                  padding: '6px 0',
                }}
              />
              <button style={{
                background: DARK, color: WHITE,
                border: 'none', borderRadius: '7px',
                width: '34px', height: '34px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', flexShrink: 0,
              }}>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '20px 32px' }}
          className="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <p style={{ color: MUTED, fontSize: '13px', margin: 0 }}>
            © 2025 Bluegift Digital · All rights reserved
          </p>
          <div className="d-flex align-items-center gap-4">
            {['Privacy Policy', 'Terms of Service'].map(item => (
              <Link key={item} to="/" style={{
                color: MUTED, fontSize: '13px', textDecoration: 'none',
              }}
                onMouseEnter={e => e.currentTarget.style.color = DARK}
                onMouseLeave={e => e.currentTarget.style.color = MUTED}>
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>

    </footer>
  )
}