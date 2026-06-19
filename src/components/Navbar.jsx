import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react'

const BLUE = '#2563EB'
const ORANGE = '#F97316'
const DARK = '#0D1117'
const WHITE = '#FFFFFF'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [selectedLang, setSelectedLang] = useState('EN')
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isHome = location.pathname === '/' || location.pathname === '/home2'
  const transparent = isHome && !scrolled
  const languages = ['EN', 'SW', 'FR', 'AR']

  const links = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Case Studies', path: '/case-studies' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ]

  const textColor = transparent ? WHITE : DARK
  const mutedColor = transparent ? 'rgba(255,255,255,0.75)' : '#6B7280'

  return (
    <nav style={{
  background: transparent ? 'transparent' : WHITE,
  height: '70px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 1000,
  boxShadow: transparent ? 'none' : '0 1px 12px rgba(0,0,0,0.08)',
  transition: 'background 0.3s, box-shadow 0.3s',
  padding: '20px',
}}>

      {/* Inner wrapper — max 1160px */}
      <div style={{
  maxWidth: '1160px',
  width: '100%',
  margin: '0 auto',
  padding: '0 32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: '70px',
}}>

        {/* ── LEFT: Logo + Nav Links ── */}
        <div className="d-flex align-items-center gap-4">

          {/* Logo */}
          <Link to="/" style={{
            textDecoration: 'none',
            display: 'flex', alignItems: 'center', flexShrink: 0,
          }}>
            <img
              src="/images/Logo-New.png"
              alt="Bluegift Digital"
              style={{
                height: '40px',
                width: 'auto',
                display: 'block',
              }}
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="d-none d-xl-flex align-items-center gap-3">
            {links.map(({ label, path }) => {
              const active = location.pathname === path
              return (
                <Link key={label} to={path} style={{
                  textDecoration: 'none',
                  color: transparent
                    ? 'rgba(255,255,255,0.9)'
                    : active ? BLUE : DARK,
                  fontWeight: active ? '700' : '500',
                  fontSize: '14px',
                  transition: 'color 0.2s',
                  whiteSpace: 'nowrap',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = transparent ? WHITE : BLUE}
                  onMouseLeave={e => e.currentTarget.style.color = transparent
                    ? 'rgba(255,255,255,0.9)'
                    : active ? BLUE : DARK}>
                  {label}
                </Link>
              )
            })}
          </div>
        </div>

        {/* ── RIGHT: Language + Toggle + CTA ── */}
        <div className="d-none d-lg-flex align-items-center gap-3">

          {/* Language Switcher */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '5px',
                color: textColor, fontWeight: '600', fontSize: '13px',
                padding: '6px 8px', borderRadius: '8px',
              }}
              onMouseEnter={e => e.currentTarget.style.background = transparent ? 'rgba(255,255,255,0.1)' : '#f5f5f5'}
              onMouseLeave={e => e.currentTarget.style.background = 'none'}>
              <Globe size={15} color={textColor} />
              {selectedLang}
              <ChevronDown size={13} color={textColor} style={{
                transform: langOpen ? 'rotate(180deg)' : 'rotate(0)',
                transition: 'transform 0.2s',
              }} />
            </button>

            {langOpen && (
              <div style={{
                position: 'absolute', top: '42px', right: 0,
                background: WHITE, borderRadius: '10px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                border: '1px solid #f0f0f0',
                overflow: 'hidden', minWidth: '80px',
                zIndex: 100,
              }}>
                {languages.map(lang => (
                  <button key={lang}
                    onClick={() => { setSelectedLang(lang); setLangOpen(false) }}
                    style={{
                      display: 'block', width: '100%',
                      padding: '9px 16px', border: 'none',
                      background: selectedLang === lang ? '#EFF6FF' : WHITE,
                      color: selectedLang === lang ? BLUE : DARK,
                      fontWeight: selectedLang === lang ? '700' : '500',
                      fontSize: '13px', textAlign: 'left', cursor: 'pointer',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#EFF6FF'}
                    onMouseLeave={e => e.currentTarget.style.background = selectedLang === lang ? '#EFF6FF' : WHITE}>
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark / Light Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              border: transparent ? '1.5px solid rgba(255,255,255,0.3)' : '1.5px solid #e5e7eb',
              borderRadius: '20px',
              padding: '3px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              width: '64px',
              height: '32px',
              position: 'relative',
              transition: 'all 0.3s',
              background: transparent
                ? 'rgba(255,255,255,0.1)'
                : darkMode ? '#1e293b' : '#EFF6FF',
            }}>
            <div style={{
              position: 'absolute', left: '6px',
              opacity: darkMode ? 0.3 : 1,
              transition: 'opacity 0.3s',
            }}>
              <Sun size={13} color={transparent ? WHITE : ORANGE} />
            </div>
            <div style={{
              position: 'absolute', right: '6px',
              opacity: darkMode ? 1 : 0.3,
              transition: 'opacity 0.3s',
            }}>
              <Moon size={13} color={transparent ? WHITE : darkMode ? WHITE : '#94a3b8'} />
            </div>
            <div style={{
              width: '24px', height: '24px', borderRadius: '50%',
              background: WHITE,
              boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
              position: 'absolute',
              left: darkMode ? '36px' : '4px',
              transition: 'left 0.3s',
            }} />
          </button>

          {/* Divider */}
          <div style={{
            width: '1px', height: '24px',
            background: transparent ? 'rgba(255,255,255,0.25)' : '#e5e7eb',
          }} />

          {/* CTA */}
          <Link to="/contact" style={{
            background: ORANGE,
            color: WHITE,
            borderRadius: '40px',
            padding: '10px 22px',
            fontWeight: '700',
            fontSize: '14px',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            Free Consultation
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="d-lg-none"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
          {menuOpen
            ? <X size={24} color={textColor} />
            : <Menu size={24} color={textColor} />}
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{
            position: 'absolute', top: '70px', left: 0, right: 0,
            background: WHITE, borderTop: '1px solid #f0f0f0',
            padding: '20px 32px 28px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            zIndex: 999,
          }}>
            {links.map(({ label, path }) => (
              <Link key={label} to={path}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block', padding: '12px 0',
                  color: DARK, textDecoration: 'none',
                  fontWeight: '600', fontSize: '15px',
                  borderBottom: '1px solid #f5f5f5',
                }}>
                {label}
              </Link>
            ))}

            <div className="d-flex gap-2 mt-3 flex-wrap">
              {languages.map(lang => (
                <button key={lang}
                  onClick={() => setSelectedLang(lang)}
                  style={{
                    background: selectedLang === lang ? BLUE : '#f5f5f5',
                    color: selectedLang === lang ? WHITE : DARK,
                    border: 'none', borderRadius: '6px',
                    padding: '6px 12px', fontWeight: '600',
                    fontSize: '13px', cursor: 'pointer',
                  }}>
                  {lang}
                </button>
              ))}
            </div>

            <Link to="/contact"
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'inline-block', marginTop: '16px',
                background: ORANGE, color: WHITE,
                borderRadius: '40px', padding: '10px 24px',
                fontWeight: '700', fontSize: '14px',
                textDecoration: 'none',
              }}>
              Free Consultation
            </Link>
          </div>
        )}

      </div>
    </nav>
  )
}