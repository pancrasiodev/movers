'use client'
import React, { useState, useMemo, useRef, useEffect } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Truck,
  Box,
  Home,
  Building2,
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  Layers,
  Check,
  Navigation,
  Compass,
  X,
  AlertCircle,
} from 'lucide-react'

// Dynamically load Real-Time Leaflet Map (client-side only)
const RealtimeRouteMap = dynamic(
  () => import('../../components/quote/RealtimeRouteMap'),
  {
    ssr: false,
    loading: () => (
      <div className="map-loading-placeholder">
        <div className="map-loader-spinner" />
        <span>Loading Live Real-Time Route Map...</span>
      </div>
    ),
  }
)

// ── Step 1: Move Sizes Data (Super Simple Everyday Language) ──
const moveSizes = [
  {
    id: '1-bedroom',
    title: '1-Bedroom / Bedsitter',
    subtitle: 'Apartment or Studio (~10–15 CBM)',
    description:
      'Perfect for singles or couples moving out of a studio or 1-bedroom flat. Includes 1 closed moving truck and 2 strong, careful movers.',
    image: '/images/neighborhood-customer-home.webp',
    badge: '1-Bedroom Move',
    estimatedTruck: '3-Tonne Enclosed Truck',
    estimatedCrew: '2 Movers + Driver',
    priceEstimate: 'Costing per CBM (Determined after survey, video sharing, or phone walkthrough)',
  },
  {
    id: '2-3-bedroom',
    title: '2-3 Bedroom House',
    subtitle: 'Apartment or Townhouse (~20–30 CBM)',
    description:
      'Our most popular home move. Includes a large box lorry, 4 trained movers, TV protection boxes, wardrobe cartons, and mattress covers.',
    image: '/images/service-residential-moving.webp',
    badge: 'Most Popular',
    estimatedTruck: '5-Tonne Large Lorry',
    estimatedCrew: '4 Movers + Supervisor',
    priceEstimate: 'Costing per CBM (Determined after survey, video sharing, or phone walkthrough)',
  },
  {
    id: '4-5-bedroom',
    title: '4-5 Bedroom Villa',
    subtitle: 'Maisonette or Standalone Home (~35–50 CBM)',
    description:
      'Complete VIP home moving. Multiple trucks, 6 experienced movers, custom wooden crating for screens, and full arrangement in your new rooms.',
    image: '/images/team-fleet-crew.webp',
    badge: 'Large Family Home',
    estimatedTruck: 'Multi-Truck Convoy / 10-Tonne',
    estimatedCrew: '6 Movers + Furniture Joiner',
    priceEstimate: 'Costing per CBM (Determined after survey, video sharing, or phone walkthrough)',
  },
  {
    id: 'office-move',
    title: 'Office or Business',
    subtitle: 'Corporate Workstations & IT',
    description:
      'Zero downtime for your company. We safely pack computers, desks, files, and chairs over the weekend or overnight so work continues smoothly.',
    image: '/images/service-commercial-move.webp',
    badge: 'Office Relocation',
    estimatedTruck: 'Dedicated Commercial Fleet',
    estimatedCrew: 'Office Moving Team',
    priceEstimate: 'Costing per CBM (Determined after survey, video sharing, or phone walkthrough)',
  },
  {
    id: 'inter-county',
    title: 'Upcountry / Inter-County',
    subtitle: 'Across Any County in Kenya',
    description:
      'Long-distance transit from Nairobi to Mombasa, Kisumu, Nakuru, Eldoret, or anywhere in Kenya with locked container trucks and live GPS tracking.',
    image: '/images/hero-convoy-sunset-hd.webp',
    badge: 'Nationwide Transit',
    estimatedTruck: 'Highway Container Lorry',
    estimatedCrew: 'Long-Distance Crew',
    priceEstimate: 'Costing per CBM (Determined after survey, video sharing, or phone walkthrough)',
  },
  {
    id: 'secure-storage',
    title: 'Storage Warehouse',
    subtitle: 'Safe Holding in Nairobi',
    description:
      'Need to store furniture for a few weeks or months? Store your household or office items in our 24/7 guarded, clean Nairobi warehouse.',
    image: '/images/overview-crates-truck.webp',
    badge: 'Safe & Guarded Storage',
    estimatedTruck: 'Pickup & Delivery Lorry',
    estimatedCrew: 'Warehouse Team',
    priceEstimate: 'Costing per CBM (Determined after survey, video sharing, or phone walkthrough)',
  },
]

// ── Step 2: Packing Extras (Simple Everyday Language) ──
const specialtyOptions = [
  {
    id: 'white-glove-packing',
    title: 'Full Packing & Unpacking',
    desc: 'You relax while we box all clothes, pack kitchen dishes, bubble wrap electronics, and unpack them in your new rooms.',
    icon: Sparkles,
  },
  {
    id: 'fragile-crating',
    title: 'Special TV & Glass Wooden Boxes',
    desc: 'Custom wooden crates made specifically for curved OLED TVs, big mirrors, chandeliers, and expensive glass tables.',
    icon: Box,
  },
  {
    id: 'furniture-assembly',
    title: 'Dismantle & Reassemble Furniture',
    desc: 'Our joinery specialists take apart big beds, sliding wardrobes, and office desks, then build them back up in your new home.',
    icon: Layers,
  },
  {
    id: 'git-insurance',
    title: 'Full Goods Protection Insurance',
    desc: '100% Goods-in-Transit insurance cover protecting your items from any accidental scratches or road incidents.',
    icon: ShieldCheck,
  },
  {
    id: 'appliances-setup',
    title: 'Mount TV & Connect Appliances',
    desc: 'We safely wall-mount your flat screen TV and hook up your washing machine, fridge, and cooker ready for use.',
    icon: Home,
  },
  {
    id: 'debris-removal',
    title: 'Box & Packaging Cleanup',
    desc: 'Once unpacking is complete, we haul away all empty cartons, tape, and plastic wrap so your new home is clean.',
    icon: CheckCircle2,
  },
]

// ── Comprehensive Kenya Location Directory for Instant Autocomplete ──
const KENYA_POPULAR_LOCATIONS = [
  'Westlands, Nairobi',
  'Kilimani, Nairobi',
  'Karen, Nairobi',
  'Kileleshwa, Nairobi',
  'Lavington, Nairobi',
  'Runda, Nairobi',
  'Muthaiga, Nairobi',
  'Spring Valley, Nairobi',
  'Parklands, Nairobi',
  'South C, Nairobi',
  'South B, Nairobi',
  'Langata, Nairobi',
  'Ngong Road, Nairobi',
  'Riverside, Nairobi',
  'Kitisuru, Nairobi',
  'Gigiri, Nairobi',
  'Rosslyn, Nairobi',
  'Ridgeways, Nairobi',
  'Garden Estate, Nairobi',
  'Roysambu, Nairobi',
  'Kasarani, Nairobi',
  'Ruiru, Kiambu',
  'Ruaka, Kiambu',
  'Kiambu Road, Kiambu',
  'Kahawa Sukari, Nairobi',
  'Kahawa Wendani, Nairobi',
  'Juja, Kiambu',
  'Thika, Kiambu',
  'Thika Greens, Kiambu',
  'Buruburu, Nairobi',
  'Donholm, Nairobi',
  'Umoja, Nairobi',
  'Embakasi, Nairobi',
  'Syokimau, Machakos',
  'Kitengela, Kajiado',
  'Athi River, Machakos',
  'Ongata Rongai, Kajiado',
  'Ngong, Kajiado',
  'Kikuyu, Kiambu',
  'Limuru, Kiambu',
  'Naivasha, Nakuru',
  'Nakuru City, Nakuru',
  'Mombasa, Coast',
  'Diani, Kwale',
  'Nyali, Mombasa',
  'Kisumu City, Kisumu',
  'Eldoret City, Uasin Gishu',
  'Nanyuki, Laikipia',
  'Machakos Town, Machakos',
]

const floorDropdownOptions = [
  'Ground Floor',
  'Elevator Available',
  '1st Floor (Stairs)',
  '2nd Floor (Stairs)',
  '3rd Floor (Stairs)',
  '4th Floor & Above (Stairs)',
  'Basement / Underground',
  'Penthouse',
]

const timeWindowOptions = [
  'Morning (08:00 AM – 11:00 AM)',
  'Midday (11:00 AM – 02:00 PM)',
  'Afternoon (02:00 PM – 05:00 PM)',
  'Evening (05:00 PM – 08:00 PM)',
  'Flexible / Any Time',
]

// ── Clean Single-Field Location Autocomplete Component ──
function AutocompleteLocationField({
  label,
  icon: Icon,
  iconColor,
  placeholder,
  value,
  onChange,
}) {
  const [query, setQuery] = useState(value || '')
  const [isOpen, setIsOpen] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const wrapperRef = useRef(null)

  useEffect(() => {
    setQuery(value || '')
  }, [value])

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredOptions = useMemo(() => {
    if (!query || query.trim() === '') {
      return KENYA_POPULAR_LOCATIONS.slice(0, 8)
    }
    const q = query.toLowerCase()
    const matches = KENYA_POPULAR_LOCATIONS.filter((loc) =>
      loc.toLowerCase().includes(q)
    )
    return matches.length > 0 ? matches.slice(0, 10) : [query]
  }, [query])

  const handleSelect = (loc) => {
    setQuery(loc)
    onChange(loc)
    setIsOpen(false)
  }

  const handleInputChange = (e) => {
    const val = e.target.value
    setQuery(val)
    onChange(val)
    setIsOpen(true)
  }

  return (
    <div className="ac-wrapper" ref={wrapperRef}>
      <label className="ac-label">
        <Icon size={15} color={iconColor} className="ac-label-icon" />
        <span>{label}</span>
      </label>

      <div className={`ac-input-container ${isFocused ? 'focused' : ''}`}>
        <Icon size={16} color={iconColor} className="ac-field-pin" />
        <input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={handleInputChange}
          onFocus={() => {
            setIsFocused(true)
            setIsOpen(true)
          }}
          onBlur={() => setIsFocused(false)}
          className="ac-input-element"
        />
        {query && (
          <button
            type="button"
            className="ac-clear-button"
            onClick={() => {
              setQuery('')
              onChange('')
            }}
            aria-label="Clear location"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {isOpen && (
        <ul className="ac-dropdown-menu">
          {filteredOptions.map((loc, idx) => (
            <li
              key={idx}
              className={`ac-dropdown-option ${loc === value ? 'selected' : ''}`}
              onMouseDown={() => handleSelect(loc)}
            >
              <MapPin size={14} color="#0180D4" className="ac-opt-icon" />
              <span>{loc}</span>
            </li>
          ))}
        </ul>
      )}

      <style jsx>{`
        .ac-wrapper {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .ac-label {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 13.5px;
          font-weight: 600;
          color: #0F172A;
          letter-spacing: -0.01em;
        }

        .ac-input-container {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          background: #FFFFFF;
          border: 1.5px solid #CBD5E1;
          border-radius: 12px;
          padding: 0 12px 0 14px;
          box-sizing: border-box;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        }

        .ac-input-container:hover {
          border-color: #94A3B8;
        }

        .ac-input-container.focused {
          border-color: #0180D4;
          box-shadow: 0 0 0 4px rgba(1, 128, 212, 0.12);
        }

        .ac-input-element {
          width: 100%;
          border: none !important;
          outline: none !important;
          background: transparent !important;
          padding: 13px 10px;
          font-size: 14.5px;
          font-weight: 500;
          color: #0F172A;
          font-family: inherit;
          box-sizing: border-box;
          -webkit-appearance: none;
          appearance: none;
        }

        .ac-input-element::placeholder {
          color: #94A3B8;
          font-weight: 400;
        }

        .ac-clear-button {
          flex-shrink: 0;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #F1F5F9;
          border: none !important;
          color: #64748B;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
          padding: 0;
        }

        .ac-clear-button:hover {
          background: #E2E8F0;
          color: #0F172A;
        }

        .ac-dropdown-menu {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          box-shadow: 0 14px 35px -5px rgba(0, 0, 0, 0.12), 0 8px 12px -6px rgba(0, 0, 0, 0.06);
          max-height: 260px;
          overflow-y: auto;
          z-index: 1000;
          padding: 6px;
          margin: 0;
          list-style: none;
        }

        .ac-dropdown-option {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          font-size: 13.5px;
          font-weight: 500;
          color: #334155;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }

        .ac-dropdown-option:hover {
          background: #F0F9FF;
          color: #0180D4;
        }

        .ac-dropdown-option.selected {
          background: #E0F2FE;
          color: #0284C7;
          font-weight: 600;
        }
      `}</style>
    </div>
  )
}

export default function MoveConfiguratorPage() {
  const [currentStep, setCurrentStep] = useState(1) // 1, 2, 3, 4
  const [selectedSizeId, setSelectedSizeId] = useState('2-3-bedroom')
  const [selectedServices, setSelectedServices] = useState([
    'white-glove-packing',
    'furniture-assembly',
    'git-insurance',
  ])

  // Step 3 Route & Schedule Form State
  const [pickupLocation, setPickupLocation] = useState('Westlands, Nairobi')
  const [pickupFloor, setPickupFloor] = useState('Elevator Available')
  const [destLocation, setDestLocation] = useState('Karen, Nairobi')
  const [destFloor, setDestFloor] = useState('Ground Floor')
  const [moveDate, setMoveDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('Morning (08:00 AM – 11:00 AM)')

  // Step 4 Contact Details
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const [validationError, setValidationError] = useState('')

  // Pre-fill location from query parameters (e.g. from location landing pages)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const p = params.get('pickup')
      const d = params.get('dest')
      if (p) setPickupLocation(p)
      if (d) setDestLocation(d)
    }
  }, [])

  const selectedSize = moveSizes.find((s) => s.id === selectedSizeId) || moveSizes[1]

  const toggleService = (id) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  // Calculate dynamic route specs for the live map
  const routeStats = useMemo(() => {
    const origin = (pickupLocation || '').toLowerCase()
    const dest = (destLocation || '').toLowerCase()

    if (dest.includes('mombasa')) {
      return { distance: '~485 km', time: 'Approx. 8.5 hrs highway transit', type: 'Highway Transit Corridor' }
    }
    if (dest.includes('kisumu')) {
      return { distance: '~354 km', time: 'Approx. 5.5 hrs highway transit', type: 'Western Corridor Highway' }
    }
    if (dest.includes('nakuru')) {
      return { distance: '~160 km', time: 'Approx. 2.5 hrs highway transit', type: 'Rift Valley Highway' }
    }
    if (dest.includes('eldoret')) {
      return { distance: '~310 km', time: 'Approx. 5 hrs highway transit', type: 'North Rift Highway' }
    }
    if (origin.includes('westlands') && dest.includes('karen')) {
      return { distance: '~18 km', time: 'Approx. 30 mins drive', type: 'Nairobi Metro Route' }
    }
    if (origin.includes('kilimani') && dest.includes('runda')) {
      return { distance: '~16 km', time: 'Approx. 25 mins drive', type: 'Nairobi Metro Route' }
    }
    return { distance: '~15 – 25 km', time: 'Approx. 35 mins direct drive', type: 'Direct Monitored Route' }
  }, [pickupLocation, destLocation])

  const validateStep = (step) => {
    if (step === 1) {
      if (!selectedSizeId) {
        setValidationError('Please select the kind of place you are moving.')
        return false
      }
    }
    if (step === 3) {
      if (!pickupLocation || !pickupLocation.trim()) {
        setValidationError('Please enter where you are moving from (Moving From).')
        if (typeof window !== 'undefined') {
          const input = document.querySelector('input[placeholder*="pickup"]')
          if (input) {
            input.focus()
            input.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }
        }
        return false
      }
      if (!destLocation || !destLocation.trim()) {
        setValidationError('Please enter where you are moving to (Moving To).')
        if (typeof window !== 'undefined') {
          const input = document.querySelector('input[placeholder*="destination"]')
          if (input) {
            input.focus()
            input.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }
        }
        return false
      }
    }
    setValidationError('')
    return true
  }

  const handleNext = () => {
    if (!validateStep(currentStep)) return
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1)
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  const handleStepJump = (targetStep) => {
    if (targetStep > currentStep) {
      for (let s = currentStep; s < targetStep; s++) {
        if (!validateStep(s)) return
      }
    }
    setValidationError('')
    setCurrentStep(targetStep)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleMoveTypeSelect = (sizeId) => {
    setSelectedSizeId(sizeId)
    setValidationError('')
    // Smooth auto-redirect to Step 2 after giving visual selection feedback
    setTimeout(() => {
      setCurrentStep(2)
      if (typeof window !== 'undefined') {
        const target = document.querySelector('.config-main-container') || document.querySelector('.config-top-banner')
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      }
    }, 280)
  }

  const handleBack = () => {
    setValidationError('')
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  const buildWhatsappUrl = () => {
    const selectedExtrasNames = selectedServices
      .map((id) => specialtyOptions.find((opt) => opt.id === id)?.title)
      .filter(Boolean)
      .join(', ')

    const msg = [
      `*NEW MOVE QUOTE REQUEST - MAGIC MOVERS*`,
      `---------------------------------`,
      `👤 *Customer:* ${fullName || 'Client'}`,
      `📞 *Phone / WhatsApp:* ${phone}`,
      email ? `✉️ *Email:* ${email}` : null,
      `📦 *Move Size:* ${selectedSize.title} (${selectedSize.subtitle})`,
      `🚚 *Vehicle Assigned:* ${selectedSize.estimatedTruck}`,
      `📍 *Moving From:* ${pickupLocation || 'Nairobi'} (${pickupFloor})`,
      `🏁 *Moving To:* ${destLocation || 'Destination'} (${destFloor})`,
      `📅 *Target Move Date:* ${moveDate || 'Flexible Schedule'} · ${timeSlot}`,
      `💰 *Estimated Cost:* ${selectedSize.priceEstimate}`,
      selectedExtrasNames ? `✨ *Extras Selected:* ${selectedExtrasNames}` : null,
      notes ? `📝 *Special Notes:* ${notes}` : null,
      `---------------------------------`,
      `_Sent via Magic Movers Instant Quote Configurator_`,
    ]
      .filter(Boolean)
      .join('\n')

    return `https://wa.me/254728159980?text=${encodeURIComponent(msg)}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    const waUrl = buildWhatsappUrl()
    setWhatsappUrl(waUrl)

    const selectedExtrasNames = selectedServices
      .map((id) => specialtyOptions.find((opt) => opt.id === id)?.title)
      .filter(Boolean)
      .join(', ')

    // 1. Dispatch email payload to Resend API (with cPanel PHP Mailer fallback)
    try {
      const emailPayload = {
        type: 'Move Quote Request',
        fullName,
        phone,
        email,
        service: 'Residential Moving',
        moveSize: selectedSize.title,
        cbmVolume: selectedSize.subtitle,
        pickupLocation,
        pickupFloor,
        destLocation,
        destFloor,
        moveDate,
        timeSlot,
        estimatedCost: selectedSize.priceEstimate,
        extras: selectedExtrasNames,
        message: notes,
        whatsappLink: waUrl,
      }

      // Send directly to verified Resend / cPanel mail dispatch handler
      let dispatched = false
      try {
        const res = await fetch('/api/send-email.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(emailPayload),
        })
        const data = await res.json().catch(() => null)
        if (res.ok && data && data.success) {
          dispatched = true
        }
      } catch (e) {}

      if (!dispatched) {
        try {
          const res = await fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(emailPayload),
          })
          const data = await res.json().catch(() => null)
          if (res.ok && data && data.success) {
            dispatched = true
          }
        } catch (e) {}
      }
    } catch (err) {
      console.warn('Email dispatch warning (handled):', err)
    }

    setSubmitting(false)
    setSubmitted(true)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const stepTitles = {
    1: { name: 'Choose size', next: 'Packing extras' },
    2: { name: 'Packing help', next: 'Route & map' },
    3: { name: 'Moving route', next: 'Get quote' },
    4: { name: 'Quote estimate', next: 'Submit request' },
  }

  return (
    <div className="configurator-page">
      {/* ── Top Header matching Homepage Style ── */}
      <header className="config-header">
        <div className="config-header-inner">
          <Link href="/" className="config-brand-link">
            <img
              src="/images/logo-magic-movers.png"
              alt="Magic Movers Kenya"
              className="config-brand-logo"
            />
          </Link>

          <div className="config-header-actions">
            <a href="tel:+254770999999" className="config-call-link">
              <Phone size={14} />
              <span>0770 999 999</span>
            </a>
            <Link href="/" className="btn-return-home">
              <span>Back to Home</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </header>

      {/* ── Main Two-Column Configurator Body ── */}
      <main className="config-main-container">
        {/* ── LEFT COLUMN: Interactive Steps Content ── */}
        <section className="config-interactive-col">
          {/* STEP 1: WHAT ARE YOU MOVING? (Simple, clean cards) */}
          {currentStep === 1 && (
            <div className="step-view-block">
              <div className="step-view-intro">
                <h2 className="step-view-heading">What kind of place are you moving?</h2>
                <p className="step-view-desc">
                  Tap the option that best matches your space.
                </p>
              </div>

              {validationError && (
                <div className="step-validation-notice" role="alert">
                  <AlertCircle size={16} color="#DC2626" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="config-cards-grid">
                {moveSizes.map((item) => {
                  const isSelected = item.id === selectedSizeId
                  return (
                    <div
                      key={item.id}
                      className={`config-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleMoveTypeSelect(item.id)}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="card-thumb-frame">
                        <img src={item.image} alt={item.title} className="card-thumb-img" />
                        <span className="card-badge-pill">{item.badge}</span>
                      </div>

                      <div className="card-body-content">
                        <h3 className="card-item-title">{item.title}</h3>
                      </div>

                      <button
                        type="button"
                        className={`card-select-btn ${isSelected ? 'is-selected' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleMoveTypeSelect(item.id)
                        }}
                      >
                        {isSelected ? (
                          <>
                            <Check size={14} />
                            <span>Selected</span>
                          </>
                        ) : (
                          <span>Select this</span>
                        )}
                      </button>
                    </div>
                  )
                })}
              </div>

              {/* Step 1 Form Actions */}
              <div className="step-form-bottom-actions step-1-actions">
                <button type="button" onClick={handleNext} className="btn-form-next">
                  <span>Continue</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: PACKING EXTRAS (Simple checkboxes) */}
          {currentStep === 2 && (
            <div className="step-view-block">
              <div className="step-view-intro">
                <h2 className="step-view-heading">Need any extra packing help?</h2>
                <p className="step-view-desc">
                  Choose what you want us to handle.
                </p>
              </div>

              {validationError && (
                <div className="step-validation-notice" role="alert">
                  <AlertCircle size={16} color="#DC2626" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="services-select-grid">
                {specialtyOptions.map((opt) => {
                  const isChecked = selectedServices.includes(opt.id)
                  const IconComponent = opt.icon
                  return (
                    <div
                      key={opt.id}
                      className={`service-option-card ${isChecked ? 'active' : ''}`}
                      onClick={() => toggleService(opt.id)}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="service-card-top">
                        <div className="service-icon-box">
                          <IconComponent size={20} color={isChecked ? '#0180D4' : '#64748B'} />
                        </div>
                        <div className={`service-check-indicator ${isChecked ? 'checked' : ''}`}>
                          {isChecked && <Check size={14} color="#FFFFFF" strokeWidth={3} />}
                        </div>
                      </div>

                      <h3 className="service-card-title">{opt.title}</h3>
                      <p className="service-card-desc">{opt.desc}</p>
                    </div>
                  )
                })}
              </div>

              {/* Step 2 Form Navigation Actions */}
              <div className="step-form-bottom-actions">
                <button type="button" onClick={handleBack} className="btn-form-prev">
                  <ArrowLeft size={16} />
                  <span>Previous</span>
                </button>
                <button type="button" onClick={handleNext} className="btn-form-next">
                  <span>Continue</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ROUTE WITH LIVE MAP & CLEAN SINGLE FIELDS WITH AUTOCOMPLETE */}
          {currentStep === 3 && (
            <div className="step-view-block">
              <div className="step-view-intro">
                <h2 className="step-view-heading">Where are you moving from and to?</h2>
                <p className="step-view-desc">
                  Type your pickup and drop-off locations to get a route preview and accurate quote.
                </p>
              </div>

              {validationError && (
                <div className="step-validation-notice" role="alert">
                  <AlertCircle size={16} color="#DC2626" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* ── Real-Time Interactive Kenya GPS Route Map ── */}
              <RealtimeRouteMap
                pickupLocation={pickupLocation}
                destLocation={destLocation}
              />

              {/* ── Clean Single Field Location & Details Form Card ── */}
              <div className="route-form-card">
                {validationError && (
                  <div className="step-validation-notice" role="alert">
                    <AlertCircle size={16} color="#DC2626" />
                    <span>{validationError}</span>
                  </div>
                )}
                <div className="form-fields-grid">
                  {/* Origin Autocomplete */}
                  <div className="form-field-group">
                    <AutocompleteLocationField
                      label="Moving From (Current House / Office) *"
                      icon={MapPin}
                      iconColor="#0180D4"
                      placeholder="Type pickup area (e.g. Westlands, Kilimani, Ruiru)"
                      value={pickupLocation}
                      onChange={(val) => {
                        setPickupLocation(val)
                        if (validationError) setValidationError('')
                      }}
                    />
                  </div>

                  {/* Origin Floor Dropdown */}
                  <div className="form-field-group">
                    <label className="field-label">Floor / Stairs at Current Place</label>
                    <select
                      value={pickupFloor}
                      onChange={(e) => setPickupFloor(e.target.value)}
                      className="config-select-input"
                    >
                      {floorDropdownOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Destination Autocomplete */}
                  <div className="form-field-group">
                    <AutocompleteLocationField
                      label="Moving To (New House / Office / City) *"
                      icon={MapPin}
                      iconColor="#10B981"
                      placeholder="Type destination area (e.g. Karen, Buruburu, Nakuru)"
                      value={destLocation}
                      onChange={(val) => {
                        setDestLocation(val)
                        if (validationError) setValidationError('')
                      }}
                    />
                  </div>

                  {/* Destination Floor Dropdown */}
                  <div className="form-field-group">
                    <label className="field-label">Floor / Stairs at New Place</label>
                    <select
                      value={destFloor}
                      onChange={(e) => setDestFloor(e.target.value)}
                      className="config-select-input"
                    >
                      {floorDropdownOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Single Clean Moving Date */}
                  <div className="form-field-group">
                    <label className="field-label">
                      <Calendar size={15} color="#0180D4" />
                      <span>When would you like to move?</span>
                    </label>
                    <input
                      type="date"
                      value={moveDate}
                      onChange={(e) => setMoveDate(e.target.value)}
                      className="config-text-input"
                    />
                  </div>

                  {/* Preferred Time Window Dropdown */}
                  <div className="form-field-group">
                    <label className="field-label">
                      <Clock size={15} color="#0180D4" />
                      <span>Preferred Start Time Window</span>
                    </label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="config-select-input"
                    >
                      {timeWindowOptions.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 3 Form Navigation Actions */}
              <div className="step-form-bottom-actions">
                <button type="button" onClick={handleBack} className="btn-form-prev">
                  <ArrowLeft size={16} />
                  <span>Previous</span>
                </button>
                <button type="button" onClick={handleNext} className="btn-form-next">
                  <span>Continue</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & SUBMIT QUOTE (Simple Contact) */}
          {currentStep === 4 && (
            <div className="step-view-block">
              {submitted ? (
                <div className="submission-success-card">
                  <div className="success-icon-bubble">
                    <CheckCircle2 size={46} color="#0180D4" strokeWidth={2.4} />
                  </div>
                  <span className="success-badge">Quote Request Submitted</span>
                  <h2 className="success-heading">Move Summary</h2>
                  <p className="success-summary">
                    Thank you, <strong>{fullName || 'Valued Client'}</strong>! Your relocation request has been received.{' '}
                    {email ? (
                      <>A complete copy of this move summary has been sent to <strong>{email}</strong>.</>
                    ) : (
                      <>Your move summary is registered with our dispatch team.</>
                    )}{' '}
                    Our operations coordinator is reviewing your specifications and will contact you directly on <strong>{phone}</strong> with your finalized quote.
                  </p>

                  <div className="success-meta-box">
                    <div className="meta-section-header">
                      <span>Confirmed Relocation Specifications</span>
                    </div>

                    <div className="meta-row">
                      <span>Customer:</span>
                      <strong>{fullName || 'Client'}</strong>
                    </div>

                    <div className="meta-row">
                      <span>Contact Phone:</span>
                      <strong>{phone}</strong>
                    </div>

                    {email && (
                      <div className="meta-row">
                        <span>Email Address:</span>
                        <strong>{email}</strong>
                      </div>
                    )}

                    <div className="meta-row">
                      <span>Move Size:</span>
                      <strong>{selectedSize.title} ({selectedSize.subtitle})</strong>
                    </div>

                    <div className="meta-row">
                      <span>Assigned Vehicle:</span>
                      <strong>{selectedSize.estimatedTruck}</strong>
                    </div>

                    <div className="meta-row">
                      <span>Moving Crew:</span>
                      <strong>{selectedSize.estimatedCrew}</strong>
                    </div>

                    <div className="meta-row">
                      <span>Pickup Location:</span>
                      <strong>
                        {pickupLocation || 'Nairobi'}
                        {pickupFloor ? ` · ${pickupFloor}` : ''}
                      </strong>
                    </div>

                    <div className="meta-row">
                      <span>Delivery Location:</span>
                      <strong>
                        {destLocation || 'Destination'}
                        {destFloor ? ` · ${destFloor}` : ''}
                      </strong>
                    </div>

                    <div className="meta-row">
                      <span>Move Date &amp; Time:</span>
                      <strong>{moveDate || 'Flexible Schedule'} · {timeSlot}</strong>
                    </div>

                    <div className="meta-row">
                      <span>Packing &amp; Extras:</span>
                      <strong>
                        {selectedServices.length > 0
                          ? selectedServices
                              .map((id) => specialtyOptions.find((opt) => opt.id === id)?.title)
                              .filter(Boolean)
                              .join(', ')
                          : 'Standard Care & Transit Protection'}
                      </strong>
                    </div>

                    {notes && (
                      <div className="meta-row meta-row-notes">
                        <span>Special Items / Notes:</span>
                        <strong>{notes}</strong>
                      </div>
                    )}
                  </div>

                  <div className="success-actions">
                    <Link href="/" className="btn-back-home-primary">
                      Return to Website
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setCurrentStep(1)
                      }}
                      className="btn-back-home-secondary"
                    >
                      Book Another Move
                    </button>
                  </div>
                </div>
              ) : (
                <div className="step-view-intro">
                  <h2 className="step-view-heading">Where should we send your quote?</h2>
                  <p className="step-view-desc">
                    Enter your contact details below to finalize your request.
                  </p>

                  <form onSubmit={handleSubmit} className="final-quote-form">
                    <div className="form-fields-grid">
                      <div className="form-field-group">
                        <label className="field-label">Your Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. John Kamau"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="config-text-input"
                        />
                      </div>

                      <div className="form-field-group">
                        <label className="field-label">Phone / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 0770 999 999"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="config-text-input"
                        />
                      </div>

                      <div className="form-field-group form-field-full-width">
                        <label className="field-label">Email Address (Optional)</label>
                        <input
                          type="email"
                          placeholder="e.g. john@example.com (for a PDF quote)"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="config-text-input"
                        />
                      </div>

                      <div className="form-field-group form-field-full-width">
                        <label className="field-label">Any heavy or delicate items? (Optional)</label>
                        <textarea
                          rows={2}
                          placeholder="e.g. Large American fridge, safe, grand piano, curved 75-inch TV, glass dining table..."
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="config-textarea-input"
                        />
                      </div>
                    </div>

                    <div className="submit-row-box">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="btn-form-prev"
                        aria-label="Previous step"
                      >
                        <ArrowLeft size={16} />
                        <span>Previous</span>
                      </button>
                      <button type="submit" disabled={submitting} className="btn-submit-config">
                        <span>{submitting ? 'Sending Request...' : 'Get Quote'}</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </section>

        {/* ── RIGHT COLUMN: Sticky Stepper Sidebar (Matching Drivelodge) ── */}
        <aside className="config-sidebar-col">
          <div className="config-sidebar-card">
            {/* Top header row */}
            <div className="sidebar-header-row">
              <span className="sidebar-kicker">Quick Configurator</span>
              <span className="sidebar-step-pill">Step {currentStep} of 4</span>
            </div>

            {/* Main Headline */}
            <h1 className="sidebar-headline">
              Plan your move in 2 minutes.
            </h1>

            {/* Explanatory note */}
            <p className="sidebar-disclaimer">
              <strong>Need a fast quote?</strong> Select your home size, tap your moving areas, and get an immediate price estimate with no hidden costs.
            </p>

            {/* ── Mobile-Only Progress Bar (Replaces 4 stacked cards on mobile <= 992px) ── */}
            <div className="config-mobile-progress-section">
              <div className="mobile-progress-meta">
                <div className="mobile-step-pill-current">
                  <span className="step-accent-dot" />
                  <span>Step {currentStep} of 4: <strong>{stepTitles[currentStep]?.name}</strong></span>
                </div>
                <span className="mobile-percent-badge">{Math.round((currentStep / 4) * 100)}%</span>
              </div>

              {/* Progress Track */}
              <div className="mobile-progress-track" role="progressbar" aria-valuenow={(currentStep / 4) * 100} aria-valuemin="0" aria-valuemax="100">
                <div
                  className="mobile-progress-fill"
                  style={{ width: `${(currentStep / 4) * 100}%` }}
                />
              </div>
            </div>

            {/* Stacked Stepper List */}
            <div className="sidebar-stepper-list">
              {/* Step 1 */}
              <div
                className={`stepper-item-card ${currentStep === 1 ? 'is-active' : currentStep > 1 ? 'is-completed' : ''}`}
                onClick={() => handleStepJump(1)}
                role="button"
                tabIndex={0}
              >
                <div className="stepper-badge-col">
                  <span className="step-num-badge">
                    {currentStep > 1 ? <Check size={12} strokeWidth={3} /> : 'Step 1'}
                  </span>
                </div>
                <div className="stepper-info-col">
                  <h4 className="stepper-title">What you are moving</h4>
                  <p className="stepper-desc">
                    {selectedSize ? selectedSize.title : 'Choose house or office size.'}
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div
                className={`stepper-item-card ${currentStep === 2 ? 'is-active' : currentStep > 2 ? 'is-completed' : ''}`}
                onClick={() => handleStepJump(2)}
                role="button"
                tabIndex={0}
              >
                <div className="stepper-badge-col">
                  <span className="step-num-badge">
                    {currentStep > 2 ? <Check size={12} strokeWidth={3} /> : 'Step 2'}
                  </span>
                </div>
                <div className="stepper-info-col">
                  <h4 className="stepper-title">Packing &amp; care extras</h4>
                  <p className="stepper-desc">
                    {selectedServices.length > 0
                      ? `${selectedServices.length} packing extras selected.`
                      : 'Choose packing and protection.'}
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div
                className={`stepper-item-card ${currentStep === 3 ? 'is-active' : currentStep > 3 ? 'is-completed' : ''}`}
                onClick={() => handleStepJump(3)}
                role="button"
                tabIndex={0}
              >
                <div className="stepper-badge-col">
                  <span className="step-num-badge">
                    {currentStep > 3 ? <Check size={12} strokeWidth={3} /> : 'Step 3'}
                  </span>
                </div>
                <div className="stepper-info-col">
                  <h4 className="stepper-title">Route &amp; map schedule</h4>
                  <p className="stepper-desc">
                    {pickupLocation ? `${pickupLocation} → ${destLocation || 'New Place'}` : 'Set pickup and destination.'}
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div
                className={`stepper-item-card ${currentStep === 4 ? 'is-active' : ''}`}
                onClick={() => handleStepJump(4)}
                role="button"
                tabIndex={0}
              >
                <div className="stepper-badge-col">
                  <span className="step-num-badge">Step 4</span>
                </div>
                <div className="stepper-info-col">
                  <h4 className="stepper-title">Quote estimate</h4>
                  <p className="stepper-desc">
                    Review your pricing breakdown and receive your quote.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Continue & Step Indicator Bar */}
            <div className="sidebar-bottom-action-bar">
              <div className="sidebar-next-label">
                {currentStep > 1 && (
                  <button type="button" onClick={handleBack} className="btn-stepper-back">
                    <ArrowLeft size={13} />
                    <span>Previous</span>
                  </button>
                )}
                {currentStep < 4 ? (
                  <span className="next-step-hint">
                    Next: {stepTitles[currentStep]?.next}
                  </span>
                ) : (
                  <span className="next-step-hint">Final Step</span>
                )}
              </div>

              {currentStep < 4 ? (
                <button type="button" onClick={handleNext} className="btn-stepper-continue">
                  <span>Continue</span>
                  <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const formEl = document.querySelector('.final-quote-form')
                    if (formEl) formEl.requestSubmit()
                  }}
                  className="btn-stepper-continue"
                >
                  <span>Get Quote</span>
                  <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>
        </aside>
      </main>

      <style jsx global>{`
        /* ── Enforce Homepage Fonts: Host Grotesk & Plus Jakarta Sans ── */
        .configurator-page,
        .configurator-page button,
        .configurator-page input,
        .configurator-page select,
        .configurator-page textarea,
        .configurator-page h1,
        .configurator-page h2,
        .configurator-page h3,
        .configurator-page h4,
        .configurator-page p,
        .configurator-page span {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;
        }
      `}</style>

      <style jsx>{`
        .configurator-page {
          min-height: 100vh;
          background: #FAFAFA;
          color: #0D1117;
        }

        /* ── Top Header ── */
        .config-header {
          position: sticky;
          top: 0;
          z-index: 50;
          background: #FFFFFF;
          border-bottom: 1px solid #E5E7EB;
        }

        .config-header-inner {
          max-width: 1440px;
          margin: 0 auto;
          height: 72px;
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .config-brand-link {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
        }

        .config-brand-logo {
          height: 38px;
          width: auto;
          object-fit: contain;
        }

        .config-header-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .config-call-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 600;
          color: #4B5563;
          text-decoration: none;
          transition: color 0.15s ease;
        }

        .config-call-link:hover {
          color: #0180D4;
        }

        .btn-return-home {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #F1F5F9;
          color: #0D1117;
          padding: 9px 18px;
          border-radius: 9999px;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
          border: 1px solid #E2E8F0;
        }

        .btn-return-home:hover {
          background: #E2E8F0;
        }

        /* ── Main Two-Column Layout ── */
        .config-main-container {
          max-width: 1440px;
          margin: 0 auto;
          padding: 40px 32px 80px;
          display: grid;
          grid-template-columns: 1fr 440px;
          gap: 48px;
          align-items: flex-start;
          box-sizing: border-box;
        }

        /* ── Left Interactive Column ── */
        .config-interactive-col {
          width: 100%;
        }

        .step-view-intro {
          margin-bottom: 28px;
        }

        .step-eyebrow {
          display: inline-block;
          font-size: 12.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #0180D4;
          margin-bottom: 8px;
        }

        
        .step-validation-notice {
          background: #FEF2F2;
          border: 1px solid #FCA5A5;
          color: #B91C1C;
          padding: 12px 18px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .step-view-heading {
          font-size: clamp(17px, 3.2vw, 28px);
          font-weight: 700;
          color: #0D1117;
          margin: 0 0 10px;
          letter-spacing: -0.025em;
          line-height: 1.2;
          white-space: nowrap;
        }

        .step-view-desc {
          font-size: 15px;
          line-height: 1.6;
          color: #64748B;
          margin: 0;
          max-width: 680px;
        }

        /* ── Step 1 Cards Grid ── */
        .config-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .config-card {
          background: #FFFFFF;
          border: none;
          border-radius: 16px;
          overflow: hidden;
          padding: 16px;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.04);
          transition: box-shadow 0.2s ease, transform 0.2s ease;
        }

        .config-card:hover {
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }

        .config-card.selected {
          box-shadow: 0 0 0 2px #0180D4, 0 10px 28px rgba(1, 128, 212, 0.12);
          background: #FFFFFF;
        }

        .card-thumb-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          background: #F8FAFC;
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 16px;
        }

        .card-thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }

        .config-card:hover .card-thumb-img {
          transform: scale(1.03);
        }

        .card-badge-pill {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(13, 17, 23, 0.85);
          backdrop-filter: blur(8px);
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 9999px;
          letter-spacing: -0.01em;
        }

        .card-body-content {
          margin-top: 14px;
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          min-height: 44px;
        }

        .card-item-title {
          font-size: 16.5px;
          font-weight: 700;
          color: #0D1117;
          margin: 0;
          letter-spacing: -0.02em;
          line-height: 1.28;
        }

        .card-select-btn {
          width: 100%;
          border: none;
          background: #F3F4F6;
          color: #374151;
          font-size: 13.5px;
          font-weight: 500;
          padding: 10px 14px;
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: all 0.2s ease;
        }

        .card-select-btn:hover {
          background: #E5E7EB;
          color: #111827;
        }

        .card-select-btn.is-selected {
          background: #0180D4;
          color: #FFFFFF;
          border: none;
        }

        /* ── Step 2 Services Select Grid ── */
        .services-select-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .service-option-card {
          background: #FFFFFF;
          border: none;
          border-radius: 14px;
          padding: 22px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.04);
          transition: all 0.2s ease;
        }

        .service-option-card:hover {
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }

        .service-option-card.active {
          box-shadow: 0 0 0 2px #0180D4, 0 8px 24px rgba(1, 128, 212, 0.12);
          background: #F0F9FF;
        }

        .service-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .service-icon-box {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: #F1F5F9;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .service-option-card.active .service-icon-box {
          background: #E0F2FE;
        }

        .service-check-indicator {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          border: 1.5px solid #CBD5E1;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
        }

        .service-check-indicator.checked {
          background: #0180D4;
          border-color: #0180D4;
        }

        .service-card-title {
          font-size: 16px;
          font-weight: 700;
          color: #0D1117;
          margin: 0 0 6px;
        }

        .service-card-desc {
          font-size: 13.5px;
          line-height: 1.55;
          color: #64748B;
          margin: 0;
        }

        /* ── Step 3: Real-Time Interactive Map Placeholder ── */
        .map-loading-placeholder {
          width: 100%;
          height: 290px;
          border-radius: 18px;
          border: 1.5px solid #E2E8F0;
          background: #F8FAFC;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          color: #64748B;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 24px;
        }

        .map-loader-spinner {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 3px solid #E2E8F0;
          border-top-color: #0180D4;
          animation: mapSpin 0.8s linear infinite;
        }

        @keyframes mapSpin {
          to {
            transform: rotate(360deg);
          }
        }

        /* ── Fast Fill Form Styles ── */
        .route-form-card,
        .final-quote-form {
          background: #FFFFFF;
          border: none;
          border-radius: 16px;
          padding: 28px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }

        .form-fields-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          width: 100%;
        }

        .form-field-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
          width: 100%;
        }

        .form-field-full-width {
          grid-column: span 2;
        }

        .field-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13.5px;
          font-weight: 600;
          color: #1E293B;
        }

        .config-text-input,
        .config-textarea-input {
          width: 100%;
          border: 1.5px solid #E2E8F0;
          border-radius: 10px;
          padding: 12px 14px;
          font-size: 14.5px;
          color: #0D1117;
          background: #FFFFFF;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
          box-sizing: border-box;
        }

        .config-text-input:focus,
        .config-textarea-input:focus {
          border-color: #0180D4;
          box-shadow: 0 0 0 3px rgba(1, 128, 212, 0.12);
        }

        /* ── Standard Clean Dropdown Select Styling ── */
        .config-select-input {
          width: 100%;
          border: 1.5px solid #E2E8F0;
          border-radius: 10px;
          padding: 12px 14px;
          font-size: 14px;
          color: #0D1117;
          background: #FFFFFF;
          outline: none;
          cursor: pointer;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
          box-sizing: border-box;
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 14px center;
          background-size: 16px;
        }

        .config-select-input:focus {
          border-color: #0180D4;
          box-shadow: 0 0 0 3px rgba(1, 128, 212, 0.12);
        }

        /* ── Autocomplete Location Dropdown ── */
        .autocomplete-wrapper {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .autocomplete-input-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .autocomplete-input {
          padding-right: 36px;
        }

        .autocomplete-clear-btn {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: #F1F5F9;
          border: none;
          color: #64748B;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .autocomplete-clear-btn:hover {
          background: #E2E8F0;
          color: #0D1117;
        }

        .autocomplete-dropdown-list {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          right: 0;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 12px;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
          max-height: 240px;
          overflow-y: auto;
          z-index: 80;
          padding: 6px;
          margin: 0;
          list-style: none;
        }

        .autocomplete-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 12px;
          font-size: 13.5px;
          color: #334155;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }

        .autocomplete-item:hover {
          background: #F8FAFC;
          color: #0180D4;
        }

        .autocomplete-item.selected {
          background: #F0F9FF;
          color: #0180D4;
          font-weight: 600;
        }

        /* Step 4 Quote Preview */
        .config-summary-preview {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 12px;
          padding: 20px;
        }

        .summary-preview-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .preview-label {
          font-size: 12px;
          font-weight: 600;
          color: #64748B;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .preview-size-title {
          font-size: 18px;
          font-weight: 700;
          color: #0D1117;
          margin: 2px 0 0;
        }

        .preview-price-tag {
          font-size: 18px;
          font-weight: 800;
          color: #0180D4;
        }

        .preview-specs-chips {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .spec-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FFFFFF;
          border: 1px solid #CBD5E1;
          font-size: 12.5px;
          font-weight: 600;
          color: #334155;
          padding: 4px 10px;
          border-radius: 6px;
        }

        .submit-row-box {
          margin-top: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding-top: 20px;
          border-top: 1px solid #E2E8F0;
        }

        .step-form-bottom-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid #E2E8F0;
        }

        .step-form-bottom-actions.step-1-actions {
          justify-content: flex-end;
        }

        .btn-form-prev {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FFFFFF;
          color: #334155;
          border: 1.5px solid #CBD5E1;
          border-radius: 9999px;
          padding: 12px 22px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        }

        .btn-form-prev:hover {
          background: #F1F5F9;
          color: #0F172A;
          border-color: #94A3B8;
          transform: translateX(-2px);
        }

        .btn-form-next {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0180D4;
          color: #FFFFFF;
          border: none;
          border-radius: 9999px;
          padding: 13px 26px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.3);
          transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-form-next:hover {
          background: #006EB8;
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(1, 128, 212, 0.4);
        }

        .btn-submit-config {
          background: #0180D4;
          color: #FFFFFF;
          border: none;
          padding: 14px 28px;
          border-radius: 9999px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.3);
        }

        .btn-submit-config:hover {
          background: #026bb3;
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(1, 128, 212, 0.4);
        }

        /* ── Move Summary & Success Card ── */
        .submission-success-card {
          background: #FFFFFF;
          border: 1.5px solid #BAE6FD;
          border-radius: 20px;
          padding: 44px 32px;
          text-align: center;
          box-shadow: 0 16px 45px rgba(1, 128, 212, 0.08);
        }

        .success-icon-bubble {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #F0F9FF;
          border: 2px solid #BAE6FD;
          margin: 0 auto 16px;
        }

        .success-badge {
          display: inline-block;
          background: #ECFDF5;
          color: #059669;
          border: 1px solid #A7F3D0;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 4px 14px;
          border-radius: 9999px;
          margin-bottom: 12px;
        }

        .success-heading {
          font-size: 28px;
          font-weight: 800;
          color: #0D1117;
          margin: 0 0 10px;
          letter-spacing: -0.02em;
        }

        .success-summary {
          font-size: 14.5px;
          line-height: 1.6;
          color: #475569;
          margin: 0 auto 26px;
          max-width: 540px;
        }

        .success-meta-box {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          padding: 22px 24px;
          margin: 0 auto 30px;
          max-width: 540px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          text-align: left;
        }

        .meta-section-header {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #0180D4;
          padding-bottom: 8px;
          border-bottom: 1px solid #E2E8F0;
          margin-bottom: 4px;
        }

        .meta-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 16px;
          font-size: 13.5px;
          color: #64748B;
        }

        .meta-row span {
          min-width: 125px;
          flex-shrink: 0;
        }

        .meta-row strong {
          color: #0F172A;
          text-align: right;
          font-weight: 600;
          word-break: break-word;
        }

        .meta-row-notes {
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
          background: #FFFFFF;
          padding: 10px 14px;
          border-radius: 8px;
          border: 1px solid #E2E8F0;
        }

        .meta-row-notes strong {
          text-align: left;
          font-weight: 500;
          color: #334155;
        }

        .success-actions {
          display: flex;
          gap: 12px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-back-home-primary {
          background: #0180D4;
          color: #FFFFFF;
          padding: 13px 26px;
          border-radius: 9999px;
          font-size: 14.5px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.3);
          transition: background 0.2s ease, transform 0.15s ease;
        }

        .btn-back-home-primary:hover {
          background: #006EB8;
          transform: translateY(-1px);
        }

        .btn-back-home-secondary {
          background: #F1F5F9;
          color: #334155;
          padding: 13px 24px;
          border-radius: 9999px;
          font-size: 14.5px;
          font-weight: 600;
          border: 1px solid #CBD5E1;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-back-home-secondary:hover {
          background: #E2E8F0;
          color: #0F172A;
        }

        /* ── Right Column Sticky Sidebar ── */
        .config-sidebar-col {
          position: sticky;
          top: 96px;
        }

        .config-sidebar-card {
          background: #FFFFFF;
          border: none;
          border-radius: 16px;
          padding: 28px 24px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }

        .sidebar-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .sidebar-kicker {
          font-size: 14px;
          font-weight: 500;
          color: #111827;
          letter-spacing: -0.01em;
        }

        .sidebar-step-pill {
          background: #F3F4F6;
          color: #4B5563;
          font-size: 11.5px;
          font-weight: 500;
          padding: 3px 10px;
          border-radius: 6px;
          letter-spacing: -0.01em;
        }

        .sidebar-headline {
          font-size: 32px;
          font-weight: 500;
          color: #000000;
          line-height: 1.15;
          letter-spacing: -0.03em;
          margin: 0 0 12px;
        }

        .sidebar-disclaimer {
          font-size: 13px;
          line-height: 1.5;
          color: #4B5563;
          font-weight: 400;
          margin: 0 0 22px;
        }

        .sidebar-disclaimer strong {
          color: #111827;
          font-weight: 600;
        }

        /* ── Stepper List Cards ── */
        .sidebar-stepper-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 26px;
        }

        .stepper-item-card {
          border: none;
          border-radius: 8px;
          padding: 12px 14px;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: #F8FAFC;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .stepper-item-card:hover {
          background: #F1F5F9;
        }

        .stepper-item-card.is-active {
          box-shadow: 0 0 0 2px #0180D4;
          background: #FFFFFF;
        }

        .stepper-item-card.is-completed {
          background: #F8FAFC;
        }

        .stepper-badge-col {
          padding-top: 1px;
        }

        .step-num-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #F3F4F6;
          color: #4B5563;
          font-size: 11px;
          font-weight: 500;
          padding: 2.5px 8px;
          border-radius: 4px;
          min-width: 44px;
          border: none;
        }

        .stepper-item-card.is-active .step-num-badge {
          background: #0180D4;
          color: #FFFFFF;
          font-weight: 500;
        }

        .stepper-item-card.is-completed .step-num-badge {
          background: #F3F4F6;
          color: #10B981;
          min-width: 24px;
          padding: 2.5px 6px;
        }

        .stepper-info-col {
          flex: 1;
        }

        .stepper-title {
          font-size: 13.5px;
          font-weight: 600;
          color: #111827;
          margin: 0 0 2px;
        }

        .stepper-desc {
          font-size: 12px;
          line-height: 1.4;
          color: #6B7280;
          font-weight: 400;
          margin: 0;
        }
          line-height: 1.45;
          color: #64748B;
          margin: 0;
        }

        /* ── Sidebar Bottom Navigation Bar ── */
        .sidebar-bottom-action-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 20px;
          border-top: none;
        }

        .sidebar-next-label {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .btn-stepper-back {
          background: none;
          border: none;
          font-size: 13px;
          font-weight: 600;
          color: #64748B;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 0;
          transition: color 0.15s ease;
        }

        .btn-stepper-back:hover {
          color: #0D1117;
        }

        .next-step-hint {
          font-size: 13px;
          color: #64748B;
          font-weight: 500;
        }

        .btn-stepper-continue {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0D1117;
          color: #FFFFFF;
          border: none;
          padding: 10px 20px;
          border-radius: 9999px;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.15s ease;
        }

        .btn-stepper-continue:hover {
          background: #232B36;
          transform: translateY(-1px);
        }

        /* ── Mobile Progress Bar (Hidden on desktop, shown on mobile) ── */
        .config-mobile-progress-section {
          display: none;
        }

        /* ── Responsive Queries ── */
        @media (max-width: 1200px) {
          .config-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 992px) {
          .config-main-container {
            grid-template-columns: 1fr;
            padding: 18px 16px 60px;
          }
          .config-sidebar-col {
            position: static;
            order: -1;
            margin-bottom: 18px;
          }
          .config-sidebar-card {
            padding: 18px 18px 16px !important;
            border-radius: 16px !important;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04) !important;
          }
          .sidebar-headline {
            font-size: clamp(15px, 4.4vw, 20px) !important;
            margin: 0 0 6px !important;
            line-height: 1.2 !important;
            white-space: nowrap !important;
          }
          .step-view-heading {
            font-size: clamp(14px, 4.2vw, 20px) !important;
            white-space: nowrap !important;
          }
          .sidebar-header-row {
            margin-bottom: 8px !important;
          }
          .sidebar-bottom-action-bar {
            display: none !important;
          }

          /* ── HIDE STACKED 4 CARDS ON MOBILE (PER USER REQUEST) ── */
          .sidebar-stepper-list {
            display: none !important;
          }

          .sidebar-disclaimer {
            display: none !important;
          }

          /* ── SHOW MOBILE PROGRESS BAR ── */
          .config-mobile-progress-section {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin: 10px 0 14px;
            width: 100%;
          }

          .mobile-progress-meta {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
          }

          .mobile-step-pill-current {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-size: 13.5px;
            color: #1E293B;
            font-weight: 500;
          }

          .step-accent-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #0180D4;
            display: inline-block;
            box-shadow: 0 0 0 3px rgba(1, 128, 212, 0.2);
          }

          .mobile-step-pill-current strong {
            color: #0180D4;
            font-weight: 700;
          }

          .mobile-percent-badge {
            background: #F0F9FF;
            color: #0180D4;
            border: 1px solid #BAE6FD;
            font-size: 11.5px;
            font-weight: 700;
            padding: 2px 8px;
            border-radius: 9999px;
          }

          .mobile-progress-track {
            width: 100%;
            height: 8px;
            background: #E2E8F0;
            border-radius: 9999px;
            overflow: hidden;
            position: relative;
          }

          .mobile-progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #0180D4 0%, #0099FF 100%);
            border-radius: 9999px;
            transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .mobile-step-dots-row {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 6px;
            width: 100%;
            margin-top: 2px;
          }

          .mobile-step-dot-item {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 8px;
            padding: 7px 4px;
            cursor: pointer;
            font-size: 11.5px;
            font-weight: 600;
            color: #64748B;
            transition: all 0.2s ease;
          }

          .mobile-step-dot-item .dot-icon {
            width: 18px;
            height: 18px;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
            font-weight: 700;
            background: #E2E8F0;
            color: #475569;
            flex-shrink: 0;
          }

          .mobile-step-dot-item.is-active {
            background: #F0F9FF;
            border-color: #0180D4;
            color: #0180D4;
          }

          .mobile-step-dot-item.is-active .dot-icon {
            background: #0180D4;
            color: #FFFFFF;
          }

          .mobile-step-dot-item.is-done {
            background: #F0FDF4;
            border-color: #BBF7D0;
            color: #166534;
          }

          .mobile-step-dot-item.is-done .dot-icon {
            background: #22C55E;
            color: #FFFFFF;
          }

          /* ── FORM BOTTOM ACTIONS (MOBILE/TABLET) ── */
          .step-form-bottom-actions,
          .submit-row-box,
          .mobile-step-bottom-actions {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 24px;
            padding-top: 16px;
            border-top: 1px solid #E2E8F0;
          }

          .btn-form-prev,
          .btn-mobile-step-back {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: #F1F5F9;
            color: #334155;
            border: 1px solid #CBD5E1;
            border-radius: 9999px;
            padding: 12px 18px;
            font-size: 13.5px;
            font-weight: 600;
            cursor: pointer;
            white-space: nowrap;
          }

          .btn-form-next,
          .btn-mobile-step-next {
            flex: 1;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            background: #0180D4;
            color: #FFFFFF;
            border: none;
            border-radius: 9999px;
            padding: 13px 20px;
            font-size: 14px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 4px 14px rgba(1, 128, 212, 0.3);
            transition: background 0.2s ease;
          }

          .btn-form-next:hover,
          .btn-mobile-step-next:hover {
            background: #006EB8;
          }

          .btn-submit-config {
            flex: 1;
            justify-content: center;
          }
        }

        @media (max-width: 768px) {
          .form-fields-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .form-field-full-width {
            grid-column: span 1 !important;
          }
        }

        @media (max-width: 640px) {
          .config-cards-grid,
          .services-select-grid,
          .form-fields-grid,
          .floor-pills-wrap {
            grid-template-columns: 1fr !important;
          }
          .form-field-full-width {
            grid-column: span 1 !important;
          }
          .config-header-inner {
            padding: 0 16px;
          }
          .config-call-link {
            display: none;
          }
          .sidebar-headline {
            font-size: clamp(15px, 4.4vw, 20px) !important;
            white-space: nowrap !important;
          }
          .step-view-heading {
            font-size: clamp(15px, 4vw, 20px) !important;
            white-space: nowrap !important;
          }
          .map-visual-frame {
            height: 190px;
          }
          .map-top-stat-bar {
            flex-direction: column;
            align-items: flex-start;
            border-radius: 12px;
            gap: 4px;
          }
        }
      `}</style>
    </div>
  )
}
