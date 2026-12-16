'use client'
import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  ArrowUpRight,
  Truck,
  Building2,
  Home,
  ShieldCheck,
  Clock,
  Compass,
  Box,
  Warehouse,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  HelpCircle,
} from 'lucide-react'

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null) // 'solutions' | 'company' | 'track'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileSubmenu, setMobileSubmenu] = useState(null)
  const [contactPanelOpen, setContactPanelOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [atFooter, setAtFooter] = useState(false)
  const navRef = useRef(null)
  const pathname = usePathname()

  // Track scroll for sticky shadow and auto-hide over footer bento card
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      const footerEl = document.getElementById('footer')
      if (footerEl) {
        const rect = footerEl.getBoundingClientRect()
        setAtFooter(rect.top < 110)
      } else {
        setAtFooter(false)
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close dropdown on outside click or escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null)
        setMobileMenuOpen(false)
        setContactPanelOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Close dropdown on route change
  useEffect(() => {
    setActiveDropdown(null)
    setMobileMenuOpen(false)
    setContactPanelOpen(false)
  }, [pathname])

  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name))
  }

  // Hide on standalone quote pages
  const isAuthPage = pathname?.startsWith('/get-started') || pathname?.startsWith('/quote')
  if (isAuthPage) return null

  return (
    <header className={`engine-navbar-master ${scrolled ? 'is-scrolled' : ''} ${mobileMenuOpen ? 'is-mobile-open' : ''} ${atFooter ? 'is-at-footer' : ''}`} ref={navRef}>
      <div className="engine-nav-inner">
        {/* ── Brand Logo ── */}
        <div className="engine-logo-col">
          <Link href="/" className="engine-brand-link" aria-label="Magic Movers Home">
            <img
              src="/images/logo-magic-movers-light.png"
              alt="Magic Movers - Move Better"
              width="132"
              height="36"
              className="nav-logo-img"
            />
          </Link>
        </div>

        {/* ── Desktop Nav Links (Blue Top Bar with White Wordings) ── */}
        <nav className="engine-nav-links d-none d-xl-flex" aria-label="Main Navigation">
          {/* 0. Home */}
          <Link
            href="/"
            className="engine-nav-link-plain"
            onClick={() => setActiveDropdown(null)}
          >
            Home
          </Link>

          {/* 1. Services (MEGA MENU - HOVER OR CLICK TO OPEN) */}
          <div className={`nav-link-dropdown-wrap has-mega-menu ${activeDropdown === 'solutions' ? 'is-open is-active-dropdown' : ''}`}>
            <button
              type="button"
              className={`engine-nav-btn ${activeDropdown === 'solutions' ? 'is-active-pill' : ''}`}
              onClick={() => toggleDropdown('solutions')}
              aria-expanded={activeDropdown === 'solutions'}
            >
              <span>Services</span>
              {activeDropdown === 'solutions' ? (
                <ChevronUp size={14} className="chevron-icon" />
              ) : (
                <ChevronDown size={14} className="chevron-icon" />
              )}
            </button>

            {/* ── Direct Inspo Mega-Menu Modal Card with OUR Services & Locations ── */}
            <div className={`engine-mega-menu-card ${activeDropdown === 'solutions' ? 'is-active-pill-card' : ''}`}>
              {/* Column 1: By Services */}
              <div className="mega-col mega-col-services">
                <span className="mega-eyebrow">By Services</span>
                <div className="mega-link-list">
                  <Link
                    href="/services/residential-moving/"
                    className="mega-nav-link"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Local Residential Moving
                  </Link>
                  <Link
                    href="/services/office-relocation/"
                    className="mega-nav-link"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Office &amp; Corporate Relocation
                  </Link>
                  <Link
                    href="/services/long-distance-movers/"
                    className="mega-nav-link"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Inter-County Long Distance
                  </Link>
                  <Link
                    href="/services/international-moving/"
                    className="mega-nav-link"
                    onClick={() => setActiveDropdown(null)}
                  >
                    International Relocation
                  </Link>
                  <Link
                    href="/services/commercial-movers/"
                    className="mega-nav-link"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Commercial &amp; Retail Logistics
                  </Link>
                  <Link
                    href="/services/storage-and-warehousing/"
                    className="mega-nav-link"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Secure Storage &amp; Warehousing
                  </Link>
                  <Link
                    href="/services"
                    className="mega-nav-link"
                    style={{ color: '#0180D4', fontWeight: '600' }}
                    onClick={() => setActiveDropdown(null)}
                  >
                    All Moving Services →
                  </Link>
                </div>
              </div>

              {/* Column 2: By Location */}
              <div className="mega-col mega-col-location">
                <span className="mega-eyebrow">By Location</span>
                <div className="mega-link-list">
                  <Link
                    href="/movers-in-nairobi"
                    className="mega-nav-link"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Movers in Nairobi
                  </Link>
                  <Link
                    href="/movers-in-kiambu"
                    className="mega-nav-link"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Movers in Kiambu
                  </Link>
                  <Link
                    href="/movers-in-thika"
                    className="mega-nav-link"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Movers in Thika
                  </Link>
                  <Link
                    href="/movers-in-kenya"
                    className="mega-nav-link"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Movers in Kenya (Nationwide)
                  </Link>
                  <Link
                    href="/locations"
                    className="mega-nav-link"
                    style={{ color: '#0180D4', fontWeight: '600' }}
                    onClick={() => setActiveDropdown(null)}
                  >
                    All Locations Directory →
                  </Link>
                </div>
              </div>

              {/* Column 3: Inspo Rounded Photo Visual Trio (Authentic Magic Movers Photos) */}
              <div className="mega-col-gallery">
                {/* Photo 1: Residential Moving Truck */}
                <div className="gallery-card card-narrow" title="White-glove residential moving">
                  <img
                    src="/images/fb/magic-movers-album-22.jpg"
                    alt="Magic Movers residential truck on move day"
                    className="gallery-photo photo-residential"
                  />
                </div>

                {/* Photo 2: Certified Packing Crew */}
                <div className="gallery-card card-medium" title="Magic Movers certified packing crew">
                  <img
                    src="/images/fb/magic-movers-album-48.jpg"
                    alt="Magic Movers crew carefully wrapping and boxing items"
                    className="gallery-photo photo-consultant"
                  />
                </div>

                {/* Photo 3: Magic Movers Truck Transit */}
                <div className="gallery-card card-wide" title="Magic Movers fleet in transit">
                  <img
                    src="/images/fb/magic-movers-album-21.jpg"
                    alt="Magic Movers moving fleet on transit"
                    className="gallery-photo photo-fleet"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 2. About Us */}
          <Link
            href="/about"
            className="engine-nav-link-plain"
            onClick={() => setActiveDropdown(null)}
          >
            About Us
          </Link>

          {/* 3. Gallery */}
          <Link
            href="/gallery"
            className="engine-nav-link-plain"
            onClick={() => setActiveDropdown(null)}
          >
            Gallery
          </Link>

          {/* 4. FAQ */}
          <Link
            href="/faq"
            className="engine-nav-link-plain"
            onClick={() => setActiveDropdown(null)}
          >
            FAQ
          </Link>

          {/* 5. Storage */}
          <Link
            href="/services/storage-and-warehousing/"
            className="engine-nav-link-plain"
            onClick={() => setActiveDropdown(null)}
          >
            Storage
          </Link>

          {/* 6. Academy */}
          <Link
            href="/academy"
            className="engine-nav-link-plain"
            onClick={() => setActiveDropdown(null)}
          >
            Academy
          </Link>

          {/* 7. Blog */}
          <Link
            href="/blog"
            className="engine-nav-link-plain"
            onClick={() => setActiveDropdown(null)}
          >
            Blog
          </Link>
        </nav>

        {/* ── Right Action Group (Track Removed per Checklist) ── */}
        <div className="engine-nav-actions">
          {!mobileMenuOpen && (
            <>
              {/* Primary Pill CTA Button (Get Free Quote / Quote) */}
              <Link href="/quote" className="engine-primary-cta-btn">
                <span className="cta-label-full">Get Free Quote</span>
                <span className="cta-label-short">Quote</span>
              </Link>
            </>
          )}

          {/* 4-Square Grid Menu Button -> Left Contact Details Panel */}
          <button
            type="button"
            className="engine-grid-menu-btn"
            onClick={() => {
              setContactPanelOpen(!contactPanelOpen)
              setActiveDropdown(null)
              setMobileMenuOpen(false)
            }}
            aria-label={contactPanelOpen ? 'Close contact details panel' : 'Open contact details panel'}
            aria-expanded={contactPanelOpen}
          >
            {contactPanelOpen ? (
              <X size={20} color="#FFFFFF" />
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
            )}
          </button>

          {/* Mobile Navigation Drawer Toggle (<= 1024px) */}
          <button
            type="button"
            className="engine-mobile-menu-btn"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen)
              setContactPanelOpen(false)
              setActiveDropdown(null)
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} color="#FFFFFF" /> : <Menu size={20} color="#FFFFFF" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu Backdrop ── */}
      {mobileMenuOpen && (
        <div
          className="engine-mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile Menu Drawer ── */}
      {mobileMenuOpen && (
        <div className="engine-mobile-drawer">
          <div className="mobile-drawer-body">
            {/* Home Link */}
            <Link href="/" className="mobile-single-link" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>

            {/* Services Accordion */}
            <div className="mobile-nav-group">
              <button
                type="button"
                className="mobile-group-header"
                onClick={() => setMobileSubmenu(mobileSubmenu === 'solutions' ? null : 'solutions')}
              >
                <span>Services</span>
                <ChevronDown size={16} className={`m-chevron ${mobileSubmenu === 'solutions' ? 'open' : ''}`} />
              </button>
              {mobileSubmenu === 'solutions' && (
                <div className="mobile-submenu-links">
                  <span className="m-sub-heading">By Services</span>
                  <Link href="/services/residential-moving/" onClick={() => setMobileMenuOpen(false)}>Local Residential Moving</Link>
                  <Link href="/services/office-relocation/" onClick={() => setMobileMenuOpen(false)}>Office &amp; Corporate Relocation</Link>
                  <Link href="/services/long-distance-movers/" onClick={() => setMobileMenuOpen(false)}>Inter-County Long Distance</Link>
                  <Link href="/services/international-moving/" onClick={() => setMobileMenuOpen(false)}>International Relocation</Link>
                  <Link href="/services/commercial-movers/" onClick={() => setMobileMenuOpen(false)}>Commercial &amp; Retail Logistics</Link>
                  <Link href="/services/storage-and-warehousing/" onClick={() => setMobileMenuOpen(false)}>Secure Storage &amp; Warehousing</Link>

                  <span className="m-sub-heading" style={{ marginTop: '16px' }}>By Location</span>
                  <Link href="/movers-in-nairobi" onClick={() => setMobileMenuOpen(false)}>Movers in Nairobi</Link>
                  <Link href="/movers-in-kiambu" onClick={() => setMobileMenuOpen(false)}>Movers in Kiambu</Link>
                  <Link href="/movers-in-thika" onClick={() => setMobileMenuOpen(false)}>Movers in Thika</Link>
                  <Link href="/movers-in-kenya" onClick={() => setMobileMenuOpen(false)}>Movers in Kenya (Nationwide)</Link>
                  <Link href="/locations" style={{ color: '#0180D4', fontWeight: '600' }} onClick={() => setMobileMenuOpen(false)}>All Locations Directory →</Link>
                </div>
              )}
            </div>

            {/* Direct Links */}
            <Link href="/about" className="mobile-single-link" onClick={() => setMobileMenuOpen(false)}>
              About Us
            </Link>
            <Link href="/gallery" className="mobile-single-link" onClick={() => setMobileMenuOpen(false)}>
              Gallery
            </Link>
            <Link href="/faq" className="mobile-single-link" onClick={() => setMobileMenuOpen(false)}>
              FAQ
            </Link>
            <Link href="/services/storage-and-warehousing/" className="mobile-single-link" onClick={() => setMobileMenuOpen(false)}>
              Storage
            </Link>
            <Link href="/academy" className="mobile-single-link" onClick={() => setMobileMenuOpen(false)}>
              Academy
            </Link>
            <Link href="/blog" className="mobile-single-link" onClick={() => setMobileMenuOpen(false)}>
              Blog
            </Link>
            <Link href="/contact" className="mobile-single-link" onClick={() => setMobileMenuOpen(false)}>
              Contact Us
            </Link>

            <div className="mobile-drawer-footer">
              <Link
                href="/quote"
                className="mobile-primary-cta"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Quote
              </Link>
              <a href="tel:0728159980" className="mobile-phone-link">
                <Phone size={15} color="#0180D4" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ── Right-Side Contact Us Slide Panel ── */}
      {contactPanelOpen && (
        <div
          className="contact-side-backdrop"
          onClick={() => setContactPanelOpen(false)}
          role="presentation"
        >
          <aside
            className="contact-side-panel"
            onClick={(e) => e.stopPropagation()}
            aria-label="Contact Us"
          >
            <div className="contact-side-top">
              <h2 className="contact-side-title">Contact Us</h2>
              <button
                type="button"
                className="contact-side-close"
                onClick={() => setContactPanelOpen(false)}
                aria-label="Close contact panel"
              >
                <X size={18} />
              </button>
            </div>

            <ul className="contact-side-list">
              <li className="contact-side-item">
                <a href="mailto:info@magicmoving.co.ke" className="contact-side-link">
                  <Mail size={18} className="contact-side-icon" />
                  <span>
                    <span className="contact-side-label">Email</span>
                    <span className="contact-side-value">info@magicmoving.co.ke</span>
                  </span>
                </a>
              </li>

              <li className="contact-side-item">
                <a href="tel:+254728159980" className="contact-side-link">
                  <Phone size={18} className="contact-side-icon" />
                  <span>
                    <span className="contact-side-label">Phone No.</span>
                    <span className="contact-side-value">+254 728 159 980</span>
                  </span>
                </a>
              </li>

              <li className="contact-side-item">
                <span className="contact-side-link">
                  <Clock size={18} className="contact-side-icon" />
                  <span>
                    <span className="contact-side-label">Working Hours</span>
                    <span className="contact-side-value">Mon – Sun · 6:00 AM – 9:00 PM</span>
                  </span>
                </span>
              </li>

              <li className="contact-side-item">
                <span className="contact-side-link">
                  <MapPin size={18} className="contact-side-icon" />
                  <span>
                    <span className="contact-side-label">Location</span>
                    <span className="contact-side-value">
                      Community Center, Opp. Quickmart, Bumbani Rd, Nairobi
                    </span>
                  </span>
                </span>
              </li>
            </ul>
          </aside>
        </div>
      )}

      {/* ── Scoped Styling (Exact Match to Inspo) ── */}
      <style jsx>{`
        .engine-navbar-master {
          position: fixed;
          top: 32px;
          left: 0;
          width: 100%;
          z-index: 1000;
          background: transparent !important;
          border-bottom: none !important;
          box-shadow: none !important;
          padding: 0 20px;
          box-sizing: border-box;
          pointer-events: none;
          display: flex;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .engine-navbar-master.is-scrolled,
        .engine-navbar-master.is-mobile-open {
          background: transparent !important;
          border-bottom: none !important;
          box-shadow: none !important;
        }

        .engine-navbar-master.is-scrolled {
          top: 16px;
        }

        .engine-navbar-master.is-at-footer:not(.is-mobile-open) {
          opacity: 0;
          transform: translateY(-28px);
          pointer-events: none;
        }

        .engine-navbar-master.is-at-footer:not(.is-mobile-open) .engine-nav-inner {
          pointer-events: none;
        }

        .engine-navbar-master.is-mobile-open .engine-primary-cta-btn,
        .engine-navbar-master.is-mobile-open .login-btn {
          display: none !important;
        }

        .engine-nav-inner {
          pointer-events: auto;
          width: 100%;
          max-width: 1140px;
          margin: 0 auto;
          height: 62px;
          padding: 8px 14px 8px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          z-index: 1002;
          background: linear-gradient(135deg, #0066B8 0%, #0180D4 52%, #29A2F2 100%) !important;
          border-radius: 14px;
          box-shadow: 0 12px 32px rgba(4, 22, 48, 0.22);
          border: none !important;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .engine-grid-menu-btn {
          background: rgba(255, 255, 255, 0.14);
          border: none !important;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
          border-radius: 8px;
          transition: background 0.18s ease;
        }

        .engine-grid-menu-btn:hover {
          background: rgba(255, 255, 255, 0.24);
        }

        .engine-mobile-menu-btn {
          display: none;
          background: rgba(255, 255, 255, 0.14);
          border: none !important;
          cursor: pointer;
          align-items: center;
          justify-content: center;
          padding: 8px;
          border-radius: 8px;
          transition: background 0.18s ease;
        }

        .engine-mobile-menu-btn:hover {
          background: rgba(255, 255, 255, 0.24);
        }

        @media (max-width: 1024px) {
          .engine-grid-menu-btn {
            display: none !important;
          }
          .engine-mobile-menu-btn {
            display: inline-flex !important;
          }
        }

        .engine-navbar-master.is-mobile-open .engine-nav-inner {
          border-radius: 14px 14px 0 0;
          background: linear-gradient(135deg, #0066B8 0%, #0180D4 52%, #29A2F2 100%) !important;
          border: none !important;
        }

        /* ── Brand Logo ── */
        .engine-logo-col {
          display: flex;
          align-items: center;
        }

        .engine-brand-link {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
        }

        .nav-logo-img {
          height: 38px;
          width: auto;
          display: block;
          object-fit: contain;
          transition: opacity 0.25s ease;
        }

        /* ── Center Navigation Links ── */
        .engine-nav-links {
          display: flex !important;
          align-items: center;
          gap: 4px;
        }

        @media (max-width: 1024px) {
          .engine-nav-links {
            display: none !important;
          }
        }

        .nav-link-dropdown-wrap {
          position: relative;
        }

        :global(.engine-nav-btn),
        .engine-nav-btn {
          background: transparent;
          border: none;
          color: #FFFFFF !important;
          font-family: inherit;
          font-size: 14.5px;
          font-weight: 500;
          padding: 8px 14px;
          border-radius: 9999px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.18s ease;
          outline: none;
          white-space: nowrap;
          text-decoration: none !important;
        }

        .engine-nav-btn:hover {
          color: #FFFFFF !important;
          background: rgba(255, 255, 255, 0.16);
        }

        /* Active Dark Pill Capsule (Inspo Signature) */
        .engine-nav-btn.is-active-pill {
          background: #1F242D !important;
          color: #FFFFFF !important;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
        }

        .chevron-icon {
          transition: transform 0.2s ease;
        }

        :global(.engine-nav-link-plain),
        .engine-nav-link-plain {
          color: #FFFFFF !important;
          font-family: inherit;
          font-size: 14.5px;
          font-weight: 500;
          padding: 8px 14px;
          text-decoration: none !important;
          border-radius: 9999px;
          transition: all 0.18s ease;
          white-space: nowrap;
          display: inline-block;
        }

        :global(.engine-nav-link-plain:hover),
        .engine-nav-link-plain:hover {
          color: #FFFFFF !important;
          background: rgba(255, 255, 255, 0.16);
        }

        /* ── Right Actions ── */
        .engine-nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        :global(.login-btn),
        .login-btn {
          font-weight: 500;
          color: #FFFFFF !important;
        }

        @media (max-width: 1199px) {
          :global(.login-btn),
          .login-btn {
            display: none !important;
          }
        }

        /* ── Keep White Text on Scrolled Blue Bar ── */
        .engine-navbar-master.is-scrolled .engine-nav-btn {
          color: #FFFFFF !important;
        }

        .engine-navbar-master.is-scrolled .engine-nav-btn:hover {
          color: #FFFFFF !important;
          background: rgba(255, 255, 255, 0.18);
        }

        .engine-navbar-master.is-scrolled .engine-nav-btn.is-active-pill {
          background: #072042 !important;
          color: #FFFFFF !important;
        }

        :global(.engine-navbar-master.is-scrolled .engine-nav-link-plain),
        .engine-navbar-master.is-scrolled .engine-nav-link-plain {
          color: #FFFFFF !important;
        }

        :global(.engine-navbar-master.is-scrolled .engine-nav-link-plain:hover),
        .engine-navbar-master.is-scrolled .engine-nav-link-plain:hover {
          color: #FFFFFF !important;
          background: rgba(255, 255, 255, 0.18);
        }

        .engine-navbar-master.is-scrolled .login-btn {
          color: #FFFFFF !important;
        }

        /* Primary Pill CTA Button (Get Free Quote) on Blue Bar */
        :global(.engine-primary-cta-btn),
        .engine-primary-cta-btn {
          background: #FFFFFF !important;
          color: #072042 !important;
          font-family: inherit;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: -0.01em;
          padding: 10px 22px;
          border-radius: 9999px;
          text-decoration: none !important;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 14px rgba(7, 32, 66, 0.18);
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        :global(.engine-primary-cta-btn:hover),
        .engine-primary-cta-btn:hover {
          background: #FACC15 !important;
          color: #072042 !important;
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(7, 32, 66, 0.25);
        }

        .mobile-primary-cta {
          background: #0180D4 !important;
          color: #FFFFFF !important;
          font-size: 16px;
          font-weight: 600;
          padding: 14px;
          border-radius: 9999px;
          text-align: center;
          text-decoration: none !important;
          box-shadow: 0 4px 16px rgba(1, 128, 212, 0.4);
        }

        /* Hamburger button */
        .engine-hamburger-btn {
          background: transparent;
          border: none;
          padding: 6px;
          cursor: pointer;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* ── Mega-Menu Card (Exact Inspo Layout - Dual Hover & Click Accessible) ── */
        .engine-mega-menu-card {
          position: fixed;
          top: 72px;
          left: 50%;
          transform: translateX(-50%) translateY(-6px);
          width: calc(100% - 64px);
          max-width: 1220px;
          background: #FFFFFF;
          border-radius: 28px;
          padding: 36px 44px;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05);
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 36px;
          z-index: 1001;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
                      visibility 0.22s;
        }

        .engine-mega-menu-card::before {
          content: '';
          position: absolute;
          top: -18px;
          left: 0;
          right: 0;
          height: 18px;
        }

        @media (min-width: 1200px) {
          .has-mega-menu:hover .engine-mega-menu-card,
          .has-mega-menu:focus-within .engine-mega-menu-card,
          .has-mega-menu.is-open .engine-mega-menu-card {
            opacity: 1 !important;
            visibility: visible !important;
            pointer-events: auto !important;
            transform: translateX(-50%) translateY(0) !important;
          }

          .has-mega-menu:hover .engine-nav-btn,
          .has-mega-menu.is-open .engine-nav-btn {
            background: #1F242D !important;
            color: #FFFFFF !important;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
          }
        }

        /* Mega Columns */
        .mega-col-services {
          width: 265px;
          flex-shrink: 0;
        }

        .mega-col-location {
          width: 250px;
          flex-shrink: 0;
        }

        .mega-eyebrow {
          font-size: 13.5px;
          font-weight: 500;
          color: #94A3B8;
          margin-bottom: 20px;
          letter-spacing: -0.01em;
        }

        .mega-link-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .mega-nav-link {
          font-size: 15px;
          font-weight: 600;
          color: #1E293B;
          text-decoration: none;
          letter-spacing: -0.01em;
          transition: color 0.15s ease, transform 0.15s ease;
          display: inline-block;
        }

        .mega-nav-link:hover {
          color: #0180D4;
          transform: translateX(3px);
        }

        /* Inspo Gallery Trio (Exact Engine Design) */
        .mega-col-gallery {
          display: flex;
          align-items: stretch;
          gap: 14px;
          height: 275px;
          margin-left: auto;
          flex-shrink: 0;
        }

        .gallery-card {
          position: relative;
          border-radius: 26px;
          overflow: hidden;
          background: #E2E8F0;
        }

        .card-narrow {
          width: 80px;
          height: 100%;
        }

        .card-medium {
          width: 150px;
          height: 100%;
        }

        .card-wide {
          width: 310px;
          height: 100%;
        }

        .gallery-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }

        .photo-residential {
          object-position: 24% center;
        }

        .photo-consultant {
          object-position: center 20%;
        }

        .photo-fleet {
          object-position: center center;
        }

        .gallery-card:hover .gallery-photo {
          transform: scale(1.04);
        }

        /* ── Standard Popovers (Company, Coverage, Login) ── */
        .engine-dropdown-popover {
          position: absolute;
          top: calc(100% + 14px);
          left: 50%;
          transform: translateX(-50%) translateY(-6px);
          background: #FFFFFF;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05);
          padding: 16px;
          z-index: 1001;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
                      visibility 0.2s;
        }

        .engine-dropdown-popover::before {
          content: '';
          position: absolute;
          top: -18px;
          left: 0;
          right: 0;
          height: 18px;
        }

        @media (min-width: 1200px) {
          .has-company-menu:hover .company-popover,
          .has-company-menu:focus-within .company-popover,
          .has-company-menu.is-open .company-popover {
            opacity: 1 !important;
            visibility: visible !important;
            pointer-events: auto !important;
            transform: translateX(-50%) translateY(0) !important;
          }

          .has-company-menu:hover .engine-nav-btn,
          .has-company-menu.is-open .engine-nav-btn {
            background: #1F242D !important;
            color: #FFFFFF !important;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.4);
          }
        }

        .services-popover {
          width: 620px;
          padding: 20px;
        }

        .services-popover-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .popover-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px;
          border-radius: 12px;
          text-decoration: none;
          transition: background 0.15s ease;
        }

        .popover-item:hover {
          background: #F8FAFC;
        }

        .item-icon-pill {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: #F0F9FF;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .item-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .item-title {
          font-size: 14.5px;
          font-weight: 600;
          color: #0F172A;
          line-height: 1.3;
        }

        .item-desc {
          font-size: 12px;
          color: #64748B;
          line-height: 1.4;
        }

        .popover-footer-bar {
          margin-top: 14px;
          padding-top: 12px;
          border-top: 1px solid #F1F5F9;
          display: flex;
          justify-content: flex-end;
        }

        .popover-footer-link {
          font-size: 13px;
          font-weight: 600;
          color: #2563EB;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .company-popover {
          width: 380px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .coverage-popover {
          width: 340px;
          padding: 20px;
        }

        .coverage-cities-grid {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .coverage-city-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .city-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10B981;
          margin-top: 6px;
          flex-shrink: 0;
        }

        .city-name {
          font-size: 14px;
          font-weight: 600;
          color: #0F172A;
          display: block;
        }

        .city-sub {
          font-size: 12px;
          color: #64748B;
          display: block;
        }

        .login-popover {
          width: 250px;
          right: 0;
          left: auto;
          transform: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .login-popover-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 10px;
          text-decoration: none;
          color: #0F172A;
          font-size: 13.5px;
          font-weight: 500;
          transition: background 0.15s ease;
        }

        .login-popover-item:hover {
          background: #F8FAFC;
          color: #2563EB;
        }

        /* ── Mobile Backdrop ── */
        .engine-mobile-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(4, 22, 48, 0.55);
          backdrop-filter: blur(4px);
          z-index: 1001;
          pointer-events: auto;
          animation: mobileBackdropFade 0.2s ease-out;
        }

        @keyframes mobileBackdropFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* ── Mobile Drawer ── */
        .engine-mobile-drawer {
          position: fixed;
          top: 82px;
          left: 12px;
          right: 12px;
          width: auto;
          max-height: calc(100vh - 100px);
          border-radius: 18px;
          background: #FFFFFF;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          padding: 24px 20px 40px;
          z-index: 1003;
          box-sizing: border-box;
          pointer-events: auto;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
          animation: mobileDrawerSlide 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes mobileDrawerSlide {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .mobile-drawer-body {
          display: flex;
          flex-direction: column;
          gap: 8px;
          max-width: 500px;
          margin: 0 auto;
        }

        .mobile-nav-group {
          border-bottom: 1px solid #F1F5F9;
          padding-bottom: 8px;
        }

        .mobile-group-header {
          width: 100%;
          background: none;
          border: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 4px;
          font-size: 17px;
          font-weight: 600;
          color: #0F172A;
          cursor: pointer;
        }

        .m-chevron {
          transition: transform 0.2s ease;
        }

        .m-chevron.open {
          transform: rotate(180deg);
        }

        .mobile-submenu-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 6px 14px 14px;
        }

        .mobile-submenu-links a {
          font-size: 15px;
          color: #475569;
          text-decoration: none;
          padding: 4px 0;
        }

        .m-sub-heading {
          font-size: 12px;
          font-weight: 700;
          color: #94A3B8;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .m-view-all {
          color: #2563EB !important;
          font-weight: 600 !important;
          margin-top: 4px;
        }

        .mobile-single-link {
          font-size: 17px;
          font-weight: 600;
          color: #0F172A;
          text-decoration: none;
          padding: 14px 4px;
          border-bottom: 1px solid #F1F5F9;
        }

        .mobile-drawer-footer {
          margin-top: 24px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          align-items: center;
        }

        .mobile-primary-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #0180D4 !important;
          color: #FFFFFF !important;
          border: 1.5px solid #0180D4 !important;
          font-size: 14.5px;
          font-weight: 700;
          padding: 13px 16px;
          border-radius: 9999px;
          text-align: center;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.28);
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .mobile-primary-cta:hover {
          background: #006eb8 !important;
          border-color: #006eb8 !important;
          color: #FFFFFF !important;
        }

        .cta-label-full {
          display: inline;
        }

        .cta-label-short {
          display: none;
        }

        .mobile-phone-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          background: transparent !important;
          border: 1.5px solid #0180D4 !important;
          border-radius: 9999px;
          color: #0180D4 !important;
          font-size: 14.5px;
          font-weight: 700;
          padding: 13px 16px;
          text-decoration: none;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .mobile-phone-link:hover {
          background: rgba(1, 128, 212, 0.08) !important;
          color: #006eb8 !important;
        }

        .mobile-phone-link:hover {
          background: #F1F5F9;
          border-color: #94A3B8;
        }

        /* ── Responsive ── */
        @media (max-width: 1200px) {
          .engine-mega-menu-card {
            grid-template-columns: 1fr;
            gap: 24px;
            max-height: 80vh;
            overflow-y: auto;
          }
          .mega-col-gallery {
            flex-direction: column;
            min-height: auto;
          }
          .gallery-card {
            height: 180px;
          }
        }

        @media (max-width: 991px) {
          .login-btn {
            display: none !important;
          }
        }

        @media (max-width: 768px) {
          .engine-nav-inner {
            padding: 0 12px 0 14px;
            height: 56px;
          }
          .nav-logo-img {
            height: 25px !important;
            width: auto;
          }
          .cta-label-full {
            display: none !important;
          }
          .cta-label-short {
            display: inline !important;
            font-weight: 700;
          }
          .engine-nav-actions {
            gap: 8px;
          }
          :global(.engine-primary-cta-btn),
          .engine-primary-cta-btn {
            font-size: 12px !important;
            padding: 6px 12px !important;
            letter-spacing: -0.01em !important;
          }
          .engine-mobile-drawer {
            top: 76px !important;
            left: 8px !important;
            right: 8px !important;
            max-height: calc(100vh - 86px) !important;
          }
          .brand-wordmark {
            font-size: 18px;
          }
          .brand-icon-box {
            width: 32px;
            height: 32px;
          }
        }

        /* ── Right-Side Contact Us Slide Panel ── */
        .contact-side-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2100;
          background: rgba(7, 32, 66, 0.42);
          backdrop-filter: blur(4px);
          pointer-events: auto;
          display: flex;
          justify-content: flex-end;
          animation: contactBackdropFade 0.2s ease-out;
        }

        @keyframes contactBackdropFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .contact-side-panel {
          width: 390px;
          max-width: 92vw;
          height: 100vh;
          background: linear-gradient(155deg, #0066B8 0%, #0180D4 54%, #29A2F2 100%);
          color: #FFFFFF;
          box-shadow: -20px 0 60px rgba(7, 32, 66, 0.28);
          display: flex;
          flex-direction: column;
          padding: 32px 28px;
          box-sizing: border-box;
          overflow-y: auto;
          animation: contactPanelSlideIn 0.24s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes contactPanelSlideIn {
          from {
            opacity: 0.7;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .contact-side-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          margin-bottom: 28px;
        }

        .contact-side-title {
          margin: 0;
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 32px;
          font-weight: 400;
          letter-spacing: -0.02em;
          color: #FFFFFF;
        }

        .contact-side-close {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: none;
          background: rgba(255, 255, 255, 0.16);
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.16s ease;
        }

        .contact-side-close:hover {
          background: rgba(255, 255, 255, 0.28);
        }

        .contact-side-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .contact-side-item {
          margin: 0;
          padding: 0 0 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.16);
        }

        .contact-side-item:last-child {
          border-bottom: none;
        }

        .contact-side-link {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          color: #FFFFFF;
          text-decoration: none;
          transition: opacity 0.16s ease, transform 0.16s ease;
        }

        a.contact-side-link:hover {
          opacity: 0.9;
          transform: translateX(3px);
        }

        .contact-side-icon {
          color: #FFFFFF;
          flex-shrink: 0;
          margin-top: 3px;
        }

        .contact-side-label {
          display: block;
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.76);
          margin-bottom: 4px;
        }

        .contact-side-value {
          display: block;
          font-size: 15px;
          font-weight: 500;
          line-height: 1.45;
          color: #FFFFFF;
        }
      `}</style>
    </header>
  )
}