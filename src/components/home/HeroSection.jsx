'use client'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

const visionStatementText =
  'As leading movers in Nairobi, we customize every move around your schedule, property, and specific needs. Ranked among top moving companies in Nairobi to make every step organized, secure, and stress-free.'
const visionWords = visionStatementText.split(' ')
const visionTotalChars = visionWords.reduce((sum, w) => sum + w.length, 0)

const clientLogos = [
  { name: 'Glenmark', src: '/images/clients/glenmark.png' },
  { name: 'Sun King', src: '/images/clients/sunking.png' },
  { name: 'Airtel', src: '/images/clients/airtel.png' },
  { name: 'Médecins Sans Frontières', src: '/images/clients/msf.png' },
  { name: 'HFC Bank', src: '/images/clients/hfc.png' },
  { name: 'CFK Africa', src: '/images/clients/cfk-africa.png' },
  { name: 'Wilmar', src: '/images/clients/wilmar.png' },
  { name: 'Embassy of Somalia', src: '/images/clients/embassy-somalia.png' },
  { name: 'Judiciary of Kenya', src: '/images/clients/kenya-judiciary.png' },
  { name: 'Dairyland', src: '/images/clients/dairyland.png' },
  { name: 'Inchcape', src: '/images/clients/inchcape.png' },
  { name: 'Spiegel Design Group', src: '/images/clients/spiegel.png' },
  { name: 'GIZ Germany', src: '/images/clients/giz.png' },
  { name: 'ReelAnalytics', src: '/images/clients/reelanalytics.png' },
  { name: 'SAPTA', src: '/images/clients/sapta.png' },
  { name: 'Home Italian Kitchens', src: '/images/clients/home-kitchen.png' },
  { name: 'NOPE Africa', src: '/images/clients/nope.png' },
  { name: "Samaritan's Purse", src: '/images/clients/samaritans-purse.png' },
  { name: 'SICPA Security', src: '/images/clients/sicpa.png' },
  { name: 'COVAW Kenya', src: '/images/clients/covaw.png' },
]

export default function HeroSection({ onGetQuote }) {
  const heroCardRef = useRef(null)
  const statementRef = useRef(null)
  const propertyDropdownRef = useRef(null)
  const calendarRef = useRef(null)
  const [revealChars, setRevealChars] = useState(0)
  const [propertySize, setPropertySize] = useState('2-3 Bedroom House')
  const [propertyDropdownOpen, setPropertyDropdownOpen] = useState(false)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const [heroForm, setHeroForm] = useState({
    pickup: '',
    destination: '',
    moveDate: '',
    phone: '',
  })
  const [heroSubmitted, setHeroSubmitted] = useState(false)
  const [isPlayingVideo, setIsPlayingVideo] = useState(false)

  const handleHeroInputChange = (e) => {
    const { name, value } = e.target
    setHeroForm((prev) => ({ ...prev, [name]: value }))
  }

  const formatDateDisplay = (iso) => {
    if (!iso) return ''
    if (iso === 'Flexible') return 'Flexible Dates'
    const [y, m, d] = iso.split('-').map(Number)
    if (!y || !m || !d) return iso
    const dt = new Date(y, m - 1, d)
    return dt.toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
  }

  const toIsoDate = (dt) => {
    const y = dt.getFullYear()
    const m = String(dt.getMonth() + 1).padStart(2, '0')
    const d = String(dt.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }

  const handleSelectCalendarDate = (dt) => {
    setHeroForm((prev) => ({ ...prev, moveDate: toIsoDate(dt) }))
    setCalendarOpen(false)
  }

  const handleSwapLocations = () => {
    setHeroForm((prev) => ({
      ...prev,
      pickup: prev.destination,
      destination: prev.pickup,
    }))
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (propertyDropdownRef.current && !propertyDropdownRef.current.contains(e.target)) {
        setPropertyDropdownOpen(false)
      }
      if (calendarRef.current && !calendarRef.current.contains(e.target)) {
        setCalendarOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleHeroFormSubmit = async (e) => {
    e.preventDefault()
    setHeroSubmitted(true)

    try {
      const payload = {
        type: 'Hero Quick Quote Request',
        fullName: 'Hero Quick Quote Lead',
        phone: heroForm.phone,
        pickupLocation: heroForm.pickup,
        destLocation: heroForm.destination,
        moveDate: heroForm.moveDate || 'Flexible',
        moveSize: propertySize,
        service: `Residential / Commercial Relocation (${propertySize})`,
        estimatedCost: 'Costing per CBM (Determined after survey, video sharing, or phone walkthrough)',
      }

      let dispatched = false
      try {
        const res = await fetch('/api/send-email.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        const data = await res.json().catch(() => null)
        if (res.ok && data && data.success) dispatched = true
      } catch (e) {}

      if (!dispatched) {
        try {
          const res = await fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })
          const data = await res.json().catch(() => null)
          if (res.ok && data && data.success) dispatched = true
        } catch (e) {}
      }
    } catch {
      // Non-blocking fallback
    }

    setTimeout(() => setHeroSubmitted(false), 5000)
  }

  useEffect(() => {
    let rafId = null

    const updateScrollEffects = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0

      // 1. Smoothly shrink hero from scale(1) to scale(0.935) over the first 240px of scroll
      if (heroCardRef.current) {
        const clampedScroll = Math.max(0, Math.min(scrollY, 240))
        const progress = clampedScroll / 240
        const scale = 1 - progress * 0.065 // reaches 0.935 at scrollY >= 240
        const translateY = clampedScroll * 0.12

        heroCardRef.current.style.transform = `perspective(1200px) translateY(${translateY.toFixed(2)}px) scale(${scale.toFixed(5)})`
      }

      // 2. Character-by-character scroll reveal on the CardFly customization statement
      if (statementRef.current) {
        const rect = statementRef.current.getBoundingClientRect()
        const vh = window.innerHeight || 900
        // Starts revealing when top of heading enters at 88% of viewport height, finishes at 35% of viewport height
        const startY = vh * 0.88
        const endY = vh * 0.35
        const rawProgress = (startY - rect.top) / (startY - endY)
        const clampedProgress = Math.max(0, Math.min(1, rawProgress))
        setRevealChars(Math.round(clampedProgress * visionTotalChars))
      }
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateScrollEffects)
    }

    updateScrollEffects()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const handleQuoteClick = (e) => {
    if (onGetQuote) {
      e.preventDefault()
      onGetQuote()
    }
  }

  const handleScrollDown = () => {
    const el = document.getElementById('working-with-strip')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="magic-hero-wrapper">
      {/* ── 1. Magic Moving Cinematic Hero Stage with Original Hero Content & Scroll Scale Animation ── */}
      <section className="magic-hero-outer-stage">
        <div
          ref={heroCardRef}
          className="magic-hero-card"
          style={{
            willChange: 'transform',
            transform: 'perspective(1200px) translateY(0px) scale(1)',
            transformOrigin: 'center center',
          }}
        >
          {/* Clipped Rounded Background Container so Quote Bar Can Straddle Lower Border */}
          <div className="magic-hero-bg-clip">
            {/* Background Cinematic Magic Movers Coastal Lorry Image */}
            <picture className="magic-bg-picture">
              <img
                src="/images/magic-moving-lorry-blue.webp"
                alt="Magic Movers branded blue lorry driving along coastal highway under rich blue sky"
                className="magic-bg-image"
                loading="eager"
                fetchPriority="high"
                onError={(e) => { e.currentTarget.src = '/images/hero-scenic-magic-lorry.webp' }}
              />
            </picture>

            {/* Cinematic Vignette & Brand Blue Sky Overlays for Text Legibility */}
            <div className="magic-overlay-vignette" aria-hidden="true" />
            <div className="magic-overlay-bottom" aria-hidden="true" />
            <div className="magic-overlay-top" aria-hidden="true" />
          </div>

          {/* Hero Content Area */}
          <div className="magic-hero-content-inner">
            {/* Top Breathing Space for Floating Nav Pill */}
            <div className="magic-top-spacer" />

            {/* Main Headline: Original Hero Headline in Instrument Serif */}
            <div className="magic-headline-block">
              <h1 className="magic-main-headline">
                <span className="headline-desktop">
                  <span className="headline-row">Moving Companies in Nairobi &amp;</span>
                  <span className="headline-row">Relocation Across Kenya</span>
                </span>
                <span className="headline-mobile">
                  <span className="headline-mobile-row">Moving Companies in</span>
                  <span className="headline-mobile-row">Nairobi &amp; Relocation</span>
                  <span className="headline-mobile-row">Across Kenya</span>
                </span>
              </h1>
            </div>

            {/* Horizontal Line with Left Circular Dot and Right Yellow Cap Accent */}
            <div className="magic-accent-line-wrap" aria-hidden="true">
              <div className="magic-accent-line">
                <span className="line-dot-left" />
                <span className="line-cap-right" />
              </div>
            </div>

            {/* Bottom Section: Supporting Copy + Sleek Frosted Horizontal Quick-Quote Bar */}
            <div className="magic-bottom-stack">
              <div className="magic-bottom-top-row">
                <p className="magic-description">
                  Ranked among the premier moving companies in Nairobi, Magic Movers provides white-glove house moves, office relocations, and secure storage across Nairobi and all 47 counties with zero scratches.
                </p>

                <button
                  type="button"
                  onClick={handleScrollDown}
                  className="magic-scroll-btn"
                  aria-label="Scroll down to clients"
                >
                  <span>Scroll</span>
                  <span className="double-chevron" aria-hidden="true">
                    <svg width="14" height="16" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="4 3 8 7 12 3" />
                      <polyline points="4 9 8 13 12 9" />
                    </svg>
                  </span>
                </button>
              </div>

              {/* Frosted Pale Sky-Blue Glassmorphic Booking Widget (All Details in One Row with Icons) */}
              <form onSubmit={handleHeroFormSubmit} className="hero-glass-booking-widget">
                {/* ── Row 1: All Details in One Row (From <-> To | Move Date <-> Phone | Property Size) ── */}
                <div className="widget-boxes-row">
                  {/* Pair 1: From <-> To with Circular Swap Icon */}
                  <div className="widget-pair-group">
                    <div className="widget-input-box">
                      <span className="widget-box-label">From</span>
                      <input
                        id="hero-pickup"
                        name="pickup"
                        type="text"
                        placeholder="e.g. Westlands, Nairobi"
                        value={heroForm.pickup}
                        onChange={handleHeroInputChange}
                        required
                        className="widget-box-input"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleSwapLocations}
                      className="widget-swap-circle"
                      title="Swap locations"
                      aria-label="Swap pickup and destination"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="17 1 21 5 17 9" />
                        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                        <polyline points="7 23 3 19 7 15" />
                        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                      </svg>
                    </button>

                    <div className="widget-input-box">
                      <span className="widget-box-label">To</span>
                      <input
                        id="hero-destination"
                        name="destination"
                        type="text"
                        placeholder="e.g. Karen / Mombasa"
                        value={heroForm.destination}
                        onChange={handleHeroInputChange}
                        required
                        className="widget-box-input"
                      />
                    </div>
                  </div>

                  {/* Pair 2: Modern Custom Calendar & Phone / WhatsApp with Icon */}
                  <div className="widget-pair-group">
                    <div ref={calendarRef} className="widget-calendar-wrap">
                      <button
                        type="button"
                        onClick={() => {
                          setCalendarOpen((o) => !o)
                          setPropertyDropdownOpen(false)
                        }}
                        className={`widget-input-box widget-date-trigger ${calendarOpen ? 'open' : ''}`}
                        aria-expanded={calendarOpen}
                        aria-haspopup="dialog"
                      >
                        <div className="widget-select-text-col">
                          <span className="widget-box-label">Move Date</span>
                          <span className={`widget-date-val ${heroForm.moveDate ? 'has-val' : ''}`}>
                            {heroForm.moveDate ? formatDateDisplay(heroForm.moveDate) : 'Add Move Date'}
                          </span>
                        </div>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0180D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="widget-cal-icon">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                      </button>

                      {calendarOpen && (() => {
                        const year = calendarMonth.getFullYear()
                        const month = calendarMonth.getMonth()
                        const firstDay = new Date(year, month, 1)
                        const startOffset = (firstDay.getDay() + 6) % 7 // Monday = 0
                        const daysInMonth = new Date(year, month + 1, 0).getDate()
                        const today = new Date()
                        const todayZero = new Date(today.getFullYear(), today.getMonth(), today.getDate())
                        const todayIso = toIsoDate(todayZero)

                        const cells = []
                        for (let i = 0; i < startOffset; i++) cells.push(null)
                        for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d))

                        const nextWeekend = new Date(todayZero)
                        const dayOfWeek = nextWeekend.getDay()
                        const daysToSat = (6 - dayOfWeek + 7) % 7 || 7
                        nextWeekend.setDate(nextWeekend.getDate() + daysToSat)

                        return (
                          <div className="widget-calendar-popover" role="dialog" aria-label="Choose move date">
                            <div className="cal-header">
                              <button
                                type="button"
                                onClick={() => setCalendarMonth(new Date(year, month - 1, 1))}
                                className="cal-nav-btn"
                                aria-label="Previous month"
                              >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="15 18 9 12 15 6" />
                                </svg>
                              </button>
                              <span className="cal-month-title">
                                {calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                              </span>
                              <button
                                type="button"
                                onClick={() => setCalendarMonth(new Date(year, month + 1, 1))}
                                className="cal-nav-btn"
                                aria-label="Next month"
                              >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                              </button>
                            </div>

                            <div className="cal-weekdays">
                              {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((wd) => (
                                <span key={wd}>{wd}</span>
                              ))}
                            </div>

                            <div className="cal-days-grid">
                              {cells.map((dt, idx) => {
                                if (!dt) return <span key={`empty-${idx}`} className="cal-day-empty" />
                                const iso = toIsoDate(dt)
                                const isPast = dt < todayZero
                                const isToday = iso === todayIso
                                const isSelected = heroForm.moveDate === iso
                                return (
                                  <button
                                    key={iso}
                                    type="button"
                                    disabled={isPast}
                                    onClick={() => handleSelectCalendarDate(dt)}
                                    className={`cal-day-btn ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${isPast ? 'past' : ''}`}
                                  >
                                    {dt.getDate()}
                                  </button>
                                )
                              })}
                            </div>

                            <div className="cal-footer-chips">
                              <button
                                type="button"
                                onClick={() => handleSelectCalendarDate(todayZero)}
                                className="cal-quick-chip"
                              >
                                Today
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectCalendarDate(nextWeekend)}
                                className="cal-quick-chip"
                              >
                                This Weekend
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setHeroForm((prev) => ({ ...prev, moveDate: 'Flexible' }))
                                  setCalendarOpen(false)
                                }}
                                className={`cal-quick-chip ${heroForm.moveDate === 'Flexible' ? 'active' : ''}`}
                              >
                                Flexible
                              </button>
                            </div>
                          </div>
                        )
                      })()}
                    </div>

                    <span className="widget-mid-badge" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>

                    <div className="widget-input-box">
                      <span className="widget-box-label">Phone / WhatsApp</span>
                      <input
                        id="hero-phone"
                        name="phone"
                        type="tel"
                        placeholder="07XX XXX XXX"
                        value={heroForm.phone}
                        onChange={handleHeroInputChange}
                        required
                        className="widget-box-input"
                      />
                    </div>
                  </div>

                  {/* Single Capsule: Custom-Styled Property / Move Size Dropdown */}
                  <div ref={propertyDropdownRef} className="widget-property-dropdown-wrap">
                    <button
                      type="button"
                      onClick={() => {
                        setPropertyDropdownOpen((o) => !o)
                        setCalendarOpen(false)
                      }}
                      className={`widget-input-box widget-select-trigger ${propertyDropdownOpen ? 'open' : ''}`}
                      aria-expanded={propertyDropdownOpen}
                      aria-haspopup="listbox"
                    >
                      <div className="widget-select-text-col">
                        <span className="widget-box-label">Property / Move Size</span>
                        <span className="widget-select-current-val">{propertySize}</span>
                      </div>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`widget-chevron ${propertyDropdownOpen ? 'rotated' : ''}`}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>

                    {propertyDropdownOpen && (
                      <ul className="widget-custom-popover align-right" role="listbox">
                        {[
                          '1-Bedroom / Studio',
                          '2-3 Bedroom House',
                          '4-5 Bedroom Villa',
                          'Office / Corporate Move',
                          'Inter-County Long Distance',
                          'Secure Storage',
                        ].map((opt) => {
                          const isSelected = propertySize === opt
                          return (
                            <li
                              key={opt}
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setPropertySize(opt)
                                setPropertyDropdownOpen(false)
                              }}
                              className={`widget-popover-option ${isSelected ? 'selected' : ''}`}
                            >
                              <span className="widget-opt-label">{opt}</span>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                </div>

                {/* ── Row 3: CBM Info Note on Left | Full Route Map + White Pill CTA on Right ── */}
                <div className="widget-bottom-bar">
                  <div className="widget-info-note">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="16" x2="12" y2="12" />
                      <line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                    <span>
                      Costing per CBM is determined after a <strong>free survey, video sharing, or phone walkthrough</strong>.
                    </span>
                  </div>

                  <div className="widget-bottom-actions">
                    <button type="submit" className="widget-show-quote-btn">
                      <span>{heroSubmitted ? 'QUOTE SENT ✓' : 'GET MY QUOTATION'}</span>
                      <svg width="18" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="1" y1="7" x2="20" y2="7" />
                        <polyline points="14 1 20 7 14 13" />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Magic Moving "We’re working with" Rounded Card with Our Clients Strip & Edge Fade Effect ── */}
      <section className="magic-clients-card-section" id="working-with-strip">
        <div className="magic-clients-card">
          {/* Left Editorial Serif Label */}
          <div className="magic-clients-label-wrap">
            <p className="magic-clients-label">We’re working with</p>
          </div>

          {/* Right Continuous Marquee with Smooth Left & Right Fade-Out Mask */}
          <div className="magic-clients-marquee-viewport">
            <div className="magic-clients-marquee-track">
              {clientLogos.concat(clientLogos).map((logo, idx) => (
                <div key={`${logo.name}-${idx}`} className="magic-client-logo-item" title={logo.name}>
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="magic-client-logo-img"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. CardFly Customization & Vision/Mission Section (Styled in Magic Movers Blue Vibe) ── */}
      <section className="blue-vision-mission-section">
        <div className="blue-vision-mission-container">
          {/* Top Centered Statement Headline with CardFly Character-by-Character Scroll Reveal */}
          <h2 ref={statementRef} className="blue-vision-statement" aria-label={visionStatementText}>
            {(() => {
              let charIdx = 0
              return visionWords.map((word, wIdx) => (
                <span key={wIdx} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                  {word.split('').map((ch, cIdx) => {
                    const isRevealed = charIdx < revealChars
                    charIdx++
                    return (
                      <span
                        key={cIdx}
                        style={{
                          color: isRevealed ? '#072042' : 'rgba(7, 32, 66, 0.34)',
                          transition: 'color 0.08s ease',
                        }}
                      >
                        {ch}
                      </span>
                    )
                  })}
                  {wIdx < visionWords.length - 1 ? '\u00A0' : ''}
                </span>
              ))
            })()}
          </h2>

          {/* Magic Movers Official Video Showcase */}
          <div className="magic-video-showcase-wrap">
            <div className="magic-video-player-card">
              {isPlayingVideo ? (
                <iframe
                  src="https://www.youtube-nocookie.com/embed/r4kZV9TgMHY?autoplay=1&rel=0&modestbranding=1"
                  title="Moving a big home from Nakuru to Nairobi ; Magic Movers"
                  className="magic-video-iframe"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(true)}
                  className="magic-video-cover-btn"
                  aria-label="Play Magic Movers relocation documentary video"
                >
                  <picture>
                    <source srcSet="/images/magic-movers-video-cover.webp" type="image/webp" />
                    <img
                      src="/images/magic-movers-video-cover.jpg"
                      alt="Magic Movers crew member on-site pre-move survey"
                      className="magic-video-cover-img"
                      loading="lazy"
                    />
                  </picture>

                  {/* Gradient Overlay for contrast */}
                  <div className="magic-video-overlay" />

                  {/* Top Badge */}
                  <div className="magic-video-top-badge">
                    <span className="magic-video-pulse-dot" />
                    <span>Watch Us In Action · Real Relocation</span>
                  </div>

                  {/* Center Play Button */}
                  <div className="magic-video-play-orb">
                    <div className="magic-video-play-ripple" />
                    <div className="magic-video-play-inner">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="#FFFFFF">
                        <polygon points="6 3 20 12 6 21 6 3" />
                      </svg>
                    </div>
                  </div>

                  {/* Bottom Info Banner */}
                  <div className="magic-video-info-banner">
                    <h3 className="magic-video-card-title">
                      Moving a Big Home from Nakuru to Nairobi
                    </h3>
                    <p className="magic-video-card-desc">
                      See our professional crew handle survey, packing, loading, and cross-county relocation with utmost care.
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .magic-hero-wrapper {
          width: 100%;
          background: #EAF3FC;
          overflow-x: clip;
        }

        /* ── 1. Outer Stage & Rounded Hero Card (Small Outer Rim in #EAF3FC) ── */
        .magic-hero-outer-stage {
          width: 100%;
          padding: 8px 10px 66px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          background: #EAF3FC;
        }

        .magic-hero-card {
          position: relative;
          width: 100%;
          max-width: 100%;
          min-height: calc(100vh - 54px);
          border-radius: 26px;
          overflow: visible;
          background: #041533;
          box-shadow: 0 20px 50px rgba(2, 12, 32, 0.14);
          display: flex;
          flex-direction: column;
        }

        .magic-hero-bg-clip {
          position: absolute;
          inset: 0;
          border-radius: 26px;
          overflow: hidden;
          z-index: 1;
          pointer-events: none;
        }

        /* Background Image & Picture */
        .magic-bg-picture {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          z-index: 1;
        }

        .magic-bg-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 45%;
          z-index: 1;
        }

        /* Vignette & Brand Blue Sky Gradient Overlays for Maximum Typography Pop */
        .magic-overlay-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 55% 42%, transparent 35%, rgba(2, 16, 48, 0.32) 100%);
          z-index: 2;
          pointer-events: none;
        }

        .magic-overlay-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 56%;
          background: linear-gradient(to top, rgba(2, 10, 26, 0.92) 0%, rgba(3, 16, 40, 0.56) 52%, transparent 100%);
          z-index: 2;
          pointer-events: none;
        }

        .magic-overlay-top {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 45%;
          background: linear-gradient(to bottom, rgba(3, 45, 118, 0.42) 0%, rgba(12, 92, 184, 0.14) 55%, transparent 100%);
          z-index: 2;
          pointer-events: none;
        }

        /* Inner Hero Content Container (Centered at Magic Moving Proportions inside Full-Bleed Card) */
        .magic-hero-content-inner {
          position: relative;
          z-index: 5;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 22px 24px 36px;
          min-height: calc(100vh - 54px);
          box-sizing: border-box;
          flex: 1;
        }

        .magic-top-spacer {
          height: 112px;
        }

        /* ── Main Headline (Instrument Serif) ── */
        .magic-headline-block {
          margin-top: 18px;
          margin-bottom: 16px;
        }

        .magic-main-headline {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(3.4rem, 6.6vw, 6.8rem);
          font-weight: 400;
          line-height: 0.96;
          letter-spacing: -0.01em;
          color: #FFFFFF;
          margin: 0;
          text-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
        }

        .headline-desktop {
          display: block;
        }

        .headline-mobile {
          display: none;
        }

        .headline-row {
          display: block;
        }

        /* ── Horizontal Accent Line with Yellow Cap ── */
        .magic-accent-line-wrap {
          width: 100%;
          margin: 14px 0 28px;
        }

        .magic-accent-line {
          position: relative;
          width: 100%;
          height: 1px;
          background: rgba(255, 255, 255, 0.38);
        }

        .line-dot-left {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #FFFFFF;
          box-shadow: 0 0 8px rgba(255, 255, 255, 0.8);
        }

        .line-cap-right {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 12px;
          height: 6px;
          border-radius: 2px;
          background: #FACC15;
          box-shadow: 0 0 10px rgba(250, 204, 21, 0.85);
        }

        /* ── Bottom Stack: Supporting Copy + Frosted Quick-Quote Bar ── */
        .magic-bottom-stack {
          display: flex;
          flex-direction: column;
          gap: 44px;
          margin-top: auto;
          width: 100%;
        }

        .magic-bottom-top-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          padding-bottom: 6px;
        }

        .magic-description {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 17px;
          font-weight: 500;
          line-height: 1.6;
          color: #FFFFFF;
          margin: 0;
          max-width: 500px;
          letter-spacing: -0.01em;
          text-shadow: 0 2px 18px rgba(0, 0, 0, 0.85), 0 1px 4px rgba(0, 0, 0, 0.7);
        }

        /* ── Frosted Pale Sky-Blue Glassmorphic Booking Widget (One-Row Layout + Reference Transparency & Colors) ── */
        .hero-glass-booking-widget {
          position: relative;
          z-index: 20;
          width: 100%;
          background: linear-gradient(
            180deg,
            rgba(235, 246, 255, 0.82) 0%,
            rgba(218, 239, 254, 0.86) 100%
          );
          backdrop-filter: blur(22px) saturate(135%);
          -webkit-backdrop-filter: blur(22px) saturate(135%);
          border: none;
          border-radius: 22px;
          padding: 20px 26px 18px;
          margin-bottom: -88px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.72),
            0 22px 54px rgba(7, 32, 66, 0.16);
        }

        .widget-property-dropdown-wrap {
          position: relative;
        }

        .widget-chevron {
          transition: transform 0.2s ease;
          flex-shrink: 0;
        }

        .widget-chevron.rotated {
          transform: rotate(180deg);
        }

        /* Row 2: Connected Pure White Capsules in ONE Horizontal Row */
        .widget-boxes-row {
          display: grid;
          grid-template-columns: 1.25fr 1.15fr 0.72fr;
          gap: 10px;
          align-items: stretch;
        }

        .widget-pair-group {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
        }

        .widget-input-box {
          background: #FFFFFF;
          border: 1.5px solid transparent;
          border-radius: 12px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 3px;
          min-width: 0;
          box-shadow: 0 4px 14px rgba(7, 32, 66, 0.05);
          transition: border-color 0.18s ease, box-shadow 0.18s ease;
        }

        .widget-input-box:hover,
        .widget-input-box:focus-within {
          border-color: #0180D4;
          box-shadow: 0 6px 18px rgba(1, 128, 212, 0.12);
        }

        .widget-select-trigger {
          width: 100%;
          height: 100%;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          text-align: left;
          color: #072042;
        }

        .widget-select-trigger.open {
          background: #FFFFFF;
          border-color: #0180D4;
          box-shadow: 0 6px 18px rgba(1, 128, 212, 0.22);
        }

        .widget-select-text-col {
          display: flex;
          flex-direction: column;
          gap: 3px;
          min-width: 0;
        }

        .widget-select-current-val {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          color: #072042;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .widget-box-label {
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 10.5px;
          font-weight: 700;
          color: #0180D4;
          letter-spacing: 0.03em;
          text-transform: uppercase;
        }

        .widget-box-input {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          padding: 0;
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          color: #072042;
          box-sizing: border-box;
        }

        .widget-box-input::placeholder {
          color: #556987;
          font-weight: 500;
        }

        .widget-swap-circle,
        .widget-mid-badge {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #FFFFFF;
          color: #0180D4;
          border: 1.5px solid #D6E8FA;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          z-index: 4;
          box-shadow: 0 3px 10px rgba(4, 22, 48, 0.16);
        }

        .widget-swap-circle {
          cursor: pointer;
          transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
        }

        .widget-swap-circle:hover {
          background: #0180D4;
          color: #FFFFFF;
          transform: translate(-50%, -50%) scale(1.1);
        }

        /* Custom Floating Popover for Property Size & Packing Tier */
        .widget-custom-popover {
          position: absolute;
          bottom: calc(100% + 10px);
          left: 0;
          min-width: 264px;
          background: #FFFFFF;
          border: 1.5px solid #C8E0F8;
          border-radius: 15px;
          padding: 7px;
          margin: 0;
          list-style: none;
          box-shadow: 0 22px 48px rgba(4, 22, 48, 0.28);
          z-index: 120;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .widget-custom-popover.align-right {
          left: auto;
          right: 0;
        }

        .widget-popover-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 9px 12px;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.15s ease;
        }

        .widget-popover-option:hover {
          background: #EAF3FC;
        }

        .widget-popover-option.selected {
          background: #D6E8FA;
        }

        .widget-opt-label {
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          color: #072042;
          white-space: nowrap;
        }

        /* ── Modern Custom Calendar Popover ── */
        .widget-calendar-wrap {
          position: relative;
          min-width: 0;
        }

        .widget-date-trigger {
          width: 100%;
          height: 100%;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          cursor: pointer;
          text-align: left;
        }

        .widget-date-trigger.open {
          border-color: #0180D4;
          box-shadow: 0 6px 18px rgba(1, 128, 212, 0.16);
        }

        .widget-date-val {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          color: #556987;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .widget-date-val.has-val {
          font-weight: 600;
          color: #072042;
        }

        .widget-cal-icon {
          flex-shrink: 0;
        }

        .widget-calendar-popover {
          position: absolute;
          bottom: calc(100% + 10px);
          left: 0;
          width: 296px;
          background: #FFFFFF;
          border: 1.5px solid #C8E0F8;
          border-radius: 18px;
          padding: 14px;
          box-shadow: 0 24px 52px rgba(4, 22, 48, 0.24);
          z-index: 130;
          box-sizing: border-box;
        }

        .cal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .cal-month-title {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: #072042;
        }

        .cal-nav-btn {
          width: 30px;
          height: 30px;
          border-radius: 9px;
          border: 1px solid #E2EEF9;
          background: #F4F9FF;
          color: #0180D4;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .cal-nav-btn:hover {
          background: #0180D4;
          color: #FFFFFF;
          border-color: #0180D4;
        }

        .cal-weekdays {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          text-align: center;
          margin-bottom: 6px;
        }

        .cal-weekdays span {
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 11px;
          font-weight: 700;
          color: #64748B;
          text-transform: uppercase;
        }

        .cal-days-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 4px;
        }

        .cal-day-empty {
          height: 34px;
        }

        .cal-day-btn {
          height: 34px;
          border: 1px solid transparent;
          border-radius: 10px;
          background: transparent;
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: #072042;
          cursor: pointer;
          transition: all 0.14s ease;
        }

        .cal-day-btn:hover:not(:disabled) {
          background: #EAF3FC;
          color: #0180D4;
        }

        .cal-day-btn.today {
          border-color: #0180D4;
          color: #0180D4;
        }

        .cal-day-btn.selected {
          background: #0180D4 !important;
          color: #FFFFFF !important;
          border-color: #0180D4;
          box-shadow: 0 4px 12px rgba(1, 128, 212, 0.35);
        }

        .cal-day-btn.past {
          color: #CBD5E1;
          cursor: not-allowed;
        }

        .cal-footer-chips {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          margin-top: 12px;
          padding-top: 10px;
          border-top: 1px solid #EAF3FC;
        }

        .cal-quick-chip {
          flex: 1;
          background: #F4F9FF;
          border: 1px solid #D6E8FA;
          border-radius: 9999px;
          padding: 5px 8px;
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 11.5px;
          font-weight: 600;
          color: #0180D4;
          cursor: pointer;
          transition: all 0.15s ease;
          white-space: nowrap;
        }

        .cal-quick-chip:hover,
        .cal-quick-chip.active {
          background: #0180D4;
          color: #FFFFFF;
          border-color: #0180D4;
        }

        /* Row 3: Bottom Info Note + Pill CTA */
        .widget-bottom-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-top: 2px;
        }

        .widget-info-note {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 12.5px;
          color: #334155;
        }

        .widget-info-note svg {
          color: #0180D4;
          flex-shrink: 0;
        }

        .widget-bottom-actions {
          display: inline-flex;
          align-items: center;
          gap: 16px;
        }

        .widget-show-quote-btn {
          background: #0180D4;
          color: #FFFFFF;
          border: none;
          border-radius: 9999px;
          padding: 13px 28px;
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          white-space: nowrap;
          box-shadow: 0 8px 22px rgba(1, 128, 212, 0.32);
          transition: all 0.2s ease;
        }

        .widget-show-quote-btn:hover {
          background: #006BB3;
          color: #FFFFFF;
          transform: translateY(-1px);
        }

        .magic-scroll-btn {
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.92);
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.01em;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 12px;
          border-radius: 9999px;
          transition: all 0.2s ease;
        }

        .magic-scroll-btn:hover {
          color: #FFFFFF;
          transform: translateY(2px);
        }

        .double-chevron {
          display: inline-flex;
          align-items: center;
          animation: scrollBounce 2s ease-in-out infinite;
        }

        @keyframes scrollBounce {
          0%, 100% {
            transform: translateY(-2px);
          }
          50% {
            transform: translateY(3px);
          }
        }

        /* ── 2. Magic Moving "We’re working with" Clients Card (Matches Shrunk Hero Width 100%) ── */
        .magic-clients-card-section {
          width: 100%;
          background: #EAF3FC;
          padding: 20px 10px 36px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
        }

        .magic-clients-card {
          width: 93.5%;
          max-width: 100%;
          min-height: 140px;
          background: #F4F9FF;
          border: none;
          border-radius: 24px;
          padding: 30px 44px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 48px;
          overflow: hidden;
        }

        .magic-clients-label-wrap {
          flex-shrink: 0;
          padding-right: 12px;
        }

        .magic-clients-label {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 26px;
          font-weight: 400;
          line-height: 1.15;
          letter-spacing: -0.01em;
          color: #0D1117;
          margin: 0;
          white-space: nowrap;
        }

        /* Marquee Viewport with Soft Left & Right Dissolve Mask */
        .magic-clients-marquee-viewport {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          position: relative;
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(0, 0, 0, 0.25) 6%,
            black 16%,
            black 84%,
            rgba(0, 0, 0, 0.25) 94%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(0, 0, 0, 0.25) 6%,
            black 16%,
            black 84%,
            rgba(0, 0, 0, 0.25) 94%,
            transparent 100%
          );
          padding: 6px 0;
        }

        .magic-clients-marquee-track {
          display: flex;
          align-items: center;
          gap: 56px;
          width: max-content;
          will-change: transform;
          animation: magicMarqueeScroll 36s linear infinite;
        }

        .magic-clients-marquee-viewport:hover .magic-clients-marquee-track {
          animation-play-state: paused;
        }

        @keyframes magicMarqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .magic-client-logo-item {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 56px;
          flex-shrink: 0;
          padding: 0 6px;
          transition: transform 0.22s ease, opacity 0.22s ease;
        }

        .magic-client-logo-item:hover {
          transform: scale(1.06);
        }

        .magic-client-logo-img {
          height: 46px;
          max-height: 50px;
          width: auto;
          max-width: 160px;
          object-fit: contain;
          display: block;
          filter: contrast(1.06) saturate(1.08);
        }

        /* ── 3. CardFly Customization & Vision/Mission Section (Magic Movers #EAF3FC Vibe) ── */
        .blue-vision-mission-section {
          width: 100%;
          background: #EAF3FC;
          padding: 64px 24px 104px;
          box-sizing: border-box;
        }

        .blue-vision-mission-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 64px;
        }

        .blue-vision-statement {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(2.1rem, 3.35vw, 48px);
          font-weight: 400;
          line-height: 1.16;
          letter-spacing: 0;
          text-transform: uppercase;
          color: rgba(7, 32, 66, 0.34);
          text-align: center;
          max-width: 1000px;
          margin: 0;
        }

        /* ── Magic Movers Official Video Showcase ── */
        .magic-video-showcase-wrap {
          width: 100%;
          max-width: 1140px;
          margin: 0 auto;
        }

        .magic-video-player-card {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          min-height: 280px;
          border-radius: 28px;
          overflow: hidden;
          background: #072042;
          box-shadow: 0 20px 48px -12px rgba(7, 32, 66, 0.22);
          border: 1px solid rgba(1, 128, 212, 0.18);
        }

        .magic-video-iframe {
          width: 100%;
          height: 100%;
          border: none;
          display: block;
        }

        .magic-video-cover-btn {
          position: relative;
          width: 100%;
          height: 100%;
          display: block;
          padding: 0;
          margin: 0;
          border: none;
          background: none;
          cursor: pointer;
          text-align: left;
        }

        .magic-video-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.45s ease;
        }

        .magic-video-cover-btn:hover .magic-video-cover-img {
          transform: scale(1.03);
        }

        .magic-video-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(7, 32, 66, 0.45) 0%,
            rgba(7, 32, 66, 0.15) 40%,
            rgba(7, 32, 66, 0.88) 100%
          );
          pointer-events: none;
        }

        .magic-video-top-badge {
          position: absolute;
          top: 24px;
          left: 28px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 18px;
          background: rgba(7, 32, 66, 0.72);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 999px;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: #FFFFFF;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .magic-video-pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #E11D48;
          box-shadow: 0 0 10px #E11D48;
          animation: pulseRed 2s infinite;
        }

        @keyframes pulseRed {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.25); }
        }

        .magic-video-play-orb {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }

        .magic-video-play-inner {
          width: 84px;
          height: 84px;
          border-radius: 50%;
          background: #0180D4;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-left: 5px;
          box-shadow: 0 10px 30px rgba(1, 128, 212, 0.45);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.25s ease;
          position: relative;
          z-index: 2;
        }

        .magic-video-cover-btn:hover .magic-video-play-inner {
          transform: scale(1.1);
          background: #006BB3;
        }

        .magic-video-play-ripple {
          position: absolute;
          width: 104px;
          height: 104px;
          border-radius: 50%;
          background: rgba(1, 128, 212, 0.35);
          animation: orbRipple 2.2s ease-out infinite;
          z-index: 1;
        }

        @keyframes orbRipple {
          0% { transform: scale(0.85); opacity: 0.8; }
          100% { transform: scale(1.55); opacity: 0; }
        }

        .magic-video-info-banner {
          position: absolute;
          bottom: 28px;
          left: 32px;
          right: 32px;
          z-index: 3;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .magic-video-card-title {
          font-family: 'Bebas Neue', 'Host Grotesk', sans-serif;
          font-size: clamp(24px, 3.2vw, 36px);
          font-weight: 400;
          color: #FFFFFF;
          margin: 0;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        }

        .magic-video-card-desc {
          font-family: 'Inter', 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: clamp(13px, 1.4vw, 15.5px);
          color: rgba(255, 255, 255, 0.88);
          margin: 0;
          line-height: 1.45;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
          max-width: 680px;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .magic-hero-outer-stage {
            padding: 8px 10px 0;
          }

          .magic-hero-card {
            min-height: 680px;
            border-radius: 24px;
          }

          .magic-hero-content-inner {
            padding: 24px 28px 36px;
            min-height: 680px;
          }

          .hero-glass-booking-widget {
            padding: 18px;
            margin-bottom: -72px;
          }

          .widget-boxes-row {
            grid-template-columns: 1fr;
          }

          .widget-bottom-bar {
            flex-direction: column;
            align-items: flex-start;
          }

          .widget-bottom-actions {
            width: 100%;
            justify-content: space-between;
          }

          .magic-clients-card-section {
            padding: 24px 12px 40px;
          }

          .magic-clients-card {
            padding: 24px 28px;
            gap: 28px;
          }

          .blue-vision-mission-section {
            padding: 64px 20px 72px;
          }

          .magic-video-player-card {
            border-radius: 24px;
          }
        }

        @media (max-width: 768px) {
          .magic-bg-image {
            object-fit: cover !important;
            object-position: 50% 24% !important;
          }

          .magic-overlay-bottom {
            height: 42% !important;
            background: linear-gradient(to top, rgba(2, 10, 26, 0.78) 0%, rgba(3, 16, 40, 0.25) 55%, transparent 100%) !important;
          }
        }

        @media (max-width: 640px) {

          .magic-hero-outer-stage {
            padding: 6px 6px 0;
          }

          .magic-hero-card {
            min-height: 620px;
            border-radius: 18px;
          }

          .magic-hero-content-inner {
            padding: 18px 20px 28px;
            min-height: 620px;
          }

          .headline-desktop {
            display: none !important;
          }

          .headline-mobile {
            display: block !important;
          }

          .headline-mobile-row {
            display: block !important;
            white-space: nowrap !important;
          }

          .magic-main-headline {
            font-size: clamp(2.35rem, 9.8vw, 3.1rem) !important;
            line-height: 1.05 !important;
            letter-spacing: -0.025em !important;
          }

          .hero-glass-booking-widget {
            padding: 16px;
            margin-bottom: -36px;
          }

          .widget-pair-group {
            grid-template-columns: 1fr;
          }

          .widget-swap-circle,
          .widget-mid-badge {
            display: none;
          }

          .magic-description {
            font-size: 14.5px;
          }

          .magic-clients-card-section {
            padding: 20px 8px 32px;
          }

          .magic-clients-card {
            flex-direction: column;
            align-items: flex-start;
            padding: 20px 20px;
            gap: 16px;
            border-radius: 18px;
          }

          .magic-clients-marquee-viewport {
            width: 100%;
          }

          .magic-clients-marquee-track {
            gap: 36px;
          }

          .magic-client-logo-img {
            height: 30px;
            max-width: 110px;
          }

          .blue-vision-mission-section {
            padding: 48px 14px 56px;
          }

          .blue-vision-mission-container {
            gap: 32px;
          }

          .magic-video-player-card {
            border-radius: 18px;
            min-height: 220px;
          }

          .magic-video-top-badge {
            top: 14px;
            left: 14px;
            font-size: 11px;
            padding: 5px 12px;
          }

          .magic-video-play-inner {
            width: 58px;
            height: 58px;
            padding-left: 3px;
          }

          .magic-video-play-inner svg {
            width: 22px;
            height: 22px;
          }

          .magic-video-play-ripple {
            width: 74px;
            height: 74px;
          }

          .magic-video-info-banner {
            bottom: 14px;
            left: 14px;
            right: 14px;
            gap: 4px;
          }

          .magic-video-card-title {
            font-size: 21px;
            line-height: 1.1;
          }

          .magic-video-card-desc {
            font-size: 12.5px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        }
      `}</style>
    </div>
  )
}
