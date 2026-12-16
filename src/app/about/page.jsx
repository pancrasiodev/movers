'use client'
import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  Award,
  Sparkles,
  HeartHandshake,
} from 'lucide-react'
import PreFooterSection from '../../components/home/PreFooterSection'

const missionVisionValuesData = [
  {
    id: 'mission',
    label: 'Our Mission',
    icon: '🎯',
    text: 'We focus on timely service, secure transportation, and customer satisfaction to ensure every move is smooth and hassle-free. From packing and loading to delivery and setup.',
  },
  {
    id: 'vision',
    label: 'Our Vision',
    icon: '👁️',
    text: 'We believe moving should feel exciting not overwhelming. To provide safe, affordable, and stress-free moving services that help people relocate with confidence and peace of mind.',
  },
  {
    id: 'values',
    label: 'Our Values',
    icon: '💎',
    text: 'Integrity, excellence, and empathy. We treat every client’s belongings as our own, providing transparent pricing with zero surprise fees, certified crews, and dedicated transit insurance.',
  },
]

// Authentic Magic Movers Gallery alternating Landscape (390x312) & Portrait (365x488) matching Magic Moving's exact rhythm
const galleryCardsData = [
  {
    type: 'landscape',
    src: '/images/crew-sofa-carry.webp',
    alt: 'Magic Movers certified residential moving crew handling furniture',
  },
  {
    type: 'portrait',
    src: '/images/crew-blanket-wrapping.webp',
    alt: 'Magic Movers crew carefully wrapping furniture with protective blankets',
  },
  {
    type: 'landscape',
    src: '/images/hero-scenic-magic-lorry.webp',
    alt: 'Magic Movers signature branded moving lorry on highway',
  },
  {
    type: 'portrait',
    src: '/images/crew-truck-loading.webp',
    alt: 'Magic Movers crew loading branded container truck',
  },
  {
    type: 'landscape',
    src: '/images/service-office-relocation.webp',
    alt: 'Magic Movers corporate relocation team handling office equipment',
  },
  {
    type: 'portrait',
    src: '/images/overview-crates-truck.webp',
    alt: 'Magic Movers branded blue security storage crates and fleet truck',
  },
]



const leadershipTeam = [
  {
    name: 'Arnold Wafula',
    role: 'Chief Operating Officer (C.O.O.)',
    image: '/images/team-arnold.webp',
    bio: 'Overseeing company-wide logistics operations, fleet transit protocols, and client service delivery across Kenya. Arnold leads our on-site crews with a commitment to zero-scratch standards, rigorous scheduling, and white-glove relocation execution.',
  },
  {
    name: 'Bramwel',
    role: 'Head of Sales & Marketing',
    image: '/images/team-bramwel.webp',
    bio: 'Steering client advisory, corporate partnerships, and brand growth. Bramwel focuses on delivering transparent moving consultations, personalized quote configurations, and building lasting relationships with residential and corporate clients nationwide.',
  },
  {
    name: 'Christine Awino',
    role: 'Operations',
    image: '/images/team-christine-awino.webp',
    bio: 'Managing end-to-end relocation scheduling, resource allocation, and team dispatch. Christine ensures every moving crew is properly equipped and coordinated for smooth, punctual residential and corporate transitions.',
  },
  {
    name: 'Benard Otieno',
    role: 'Quality Assurance',
    image: '/images/team-benard-otieno.webp',
    bio: 'Safeguarding Magic Movers’ white-glove standards across every move. Benard leads rigorous safety evaluations, packing quality inspections, and equipment checks to ensure zero-damage handovers on every project.',
  },
  {
    name: 'Laurene Areyo',
    role: 'Customer Care Assistant',
    image: '/images/team-laurene-areyo.webp',
    bio: 'Dedicated to providing responsive, empathetic client support from initial inquiry to post-move follow-up. Laurene ensures every client transition is stress-free, transparently communicated, and supported 24/7.',
  },
]

export default function AboutPage() {
  const lorryPhotoRef = useRef(null)
  const [activeTabIdx, setActiveTabIdx] = useState(0)
  const [tabProgress, setTabProgress] = useState(0)

  // Auto-advance tabs with progress animation every 6 seconds
  useEffect(() => {
    const duration = 6000
    const stepTime = 50
    const increment = (stepTime / duration) * 100

    const interval = setInterval(() => {
      setTabProgress((prev) => {
        if (prev >= 100) {
          setActiveTabIdx((current) => (current + 1) % missionVisionValuesData.length)
          return 0
        }
        return prev + increment
      })
    }, stepTime)

    return () => clearInterval(interval)
  }, [activeTabIdx])

  const handleSelectTab = (idx) => {
    setActiveTabIdx(idx)
    setTabProgress(0)
  }

  useEffect(() => {
    let ticking = false

    const updateScale = () => {
      if (!lorryPhotoRef.current) return
      const rect = lorryPhotoRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight || 800

      // When the card is near bottom of viewport, progress = 0 (scale = 0.86)
      // As it scrolls toward the center/upper viewport, progress = 1 (scale = 1.0)
      const startTrigger = windowHeight * 0.95
      const endTrigger = windowHeight * 0.28
      const progress = Math.min(Math.max((startTrigger - rect.top) / (startTrigger - endTrigger), 0), 1)

      // Interpolate from 0.86 (shrunk) to 1.0 (enlarged full size)
      const currentScale = 0.86 + progress * 0.14
      lorryPhotoRef.current.style.transform = `scale(${currentScale})`
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScale)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    updateScale()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="about-page-wrapper">
      {/* ── 1. Magic Moving-Style About Us Hero Section ── */}
      <section className="magic-about-hero-section">
        <div className="magic-about-hero-container">
          {/* Eyebrow Pill */}
          <div className="magic-about-pill">
            <span className="pill-info-icon">ⓘ</span>
            <span className="pill-label">About Us</span>
          </div>

          {/* Heading */}
          <h1 className="magic-about-hero-title">
            Your friendly<br />
            movers in Nairobi
          </h1>

          {/* Photo Gallery Track (Authentic Magic Movers Relocation Cards in Magic Moving Staggered Infinite Marquee) */}
          <div className="magic-about-gallery-stage">
            <div className="magic-about-gallery-track">
              {[...galleryCardsData, ...galleryCardsData].map((card, idx) => (
                <div
                  key={`${card.src}-${idx}`}
                  className={`magic-gallery-card magic-card-${card.type}`}
                >
                  <img
                    src={card.src}
                    alt={card.alt}
                    className="magic-gallery-card-img"
                    loading={idx < 4 ? 'eager' : 'lazy'}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Magic Moving-Style Our Story Section ── */}
      <section className="magic-story-section">
        <div className="magic-story-container">
          {/* Eyebrow Pill */}
          <div className="magic-story-pill">
            <span>+ Our Story</span>
          </div>

          {/* Big Editorial Statement */}
          <h2 className="magic-story-statement">
            Magic Movers began in the heart of Nairobi, founded with a single reliable truck and a clear mission. What started as a dedicated local moving team, helping families relocate with genuine care, soon became Kenya’s benchmark for white-glove <span className="magic-story-faded">relocations.</span> Today, as trusted movers in Nairobi, our certified crew ensures every transition is effortless and secure.
          </h2>

          {/* Centered Large Photo Card with Scroll Scaling */}
          <div className="magic-story-photo-card" ref={lorryPhotoRef}>
            <img
              src="/images/hero-scenic-magic-lorry.webp"
              alt="Magic Movers signature branded moving lorry traveling on Kenyan highway"
              className="magic-story-card-img"
            />
          </div>

          {/* 3 Metric Cards below Lorry Photo */}
          <div className="magic-story-metrics-grid">
            <div className="magic-metric-card">
              <span className="magic-metric-number">15+</span>
              <p className="magic-metric-desc">
                Service Areas: Reliable moving support across neighborhoods and nearby cities.
              </p>
            </div>

            <div className="magic-metric-card">
              <span className="magic-metric-number">100%</span>
              <p className="magic-metric-desc">
                Certified Relocation Crew. Full-time specialists trained in safe packing and transit.
              </p>
            </div>

            <div className="magic-metric-card">
              <span className="magic-metric-number">24/7</span>
              <p className="magic-metric-desc">
                Customer Support. Fast help and booking assistance whenever needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Magic Moving-Style Mission, Vision & Values Section ── */}
      <section className="magic-mission-section">
        <div className="magic-mission-container">
          {/* Eyebrow Pill */}
          <div className="magic-mission-pill">
            <span>+ What Drives Us</span>
          </div>

          {/* Heading in Instrument Serif */}
          <h2 className="magic-mission-title">
            Our mission and vision
          </h2>

          {/* Stage Card with Magic Movers Fleet Background */}
          <div className="magic-mission-stage-card">
            <img
              src="/images/hero-convoy-sunset-hd.webp"
              alt="Magic Movers dedicated long-distance relocation fleet convoy across Kenya"
              className="magic-mission-stage-bg"
            />

            {/* Dark Bottom Gradient Overlay */}
            <div className="magic-mission-overlay">
              {/* Segmented Progress Line */}
              <div className="magic-mission-progress-bar">
                {missionVisionValuesData.map((item, idx) => (
                  <div
                    key={item.id}
                    className="magic-progress-segment"
                    onClick={() => handleSelectTab(idx)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Switch to ${item.label}`}
                  >
                    <div
                      className="magic-progress-fill"
                      style={{
                        width:
                          idx === activeTabIdx
                            ? `${tabProgress}%`
                            : idx < activeTabIdx
                            ? '100%'
                            : '0%',
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Content Row: Left Tab Pill, Right Statement */}
              <div className="magic-mission-content-row">
                <div className="magic-mission-tabs">
                  {missionVisionValuesData.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`magic-tab-btn ${idx === activeTabIdx ? 'active' : ''}`}
                      onClick={() => handleSelectTab(idx)}
                    >
                      <span className="magic-tab-icon">{tab.icon}</span>
                      <span className="magic-tab-label">{tab.label}</span>
                    </button>
                  ))}
                </div>

                <div className="magic-mission-statement-box">
                  <p className="magic-mission-statement">
                    {missionVisionValuesData[activeTabIdx].text}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Meet the Team Section (Drivelodge Inspo matching media_1792436236384_b7c66e87.png) ── */}
      <section className="team-drivelodge-section" id="team">
        <div className="team-drivelodge-container">
          <div className="team-header-row">
            <h2 className="team-section-title">Meet the team behind Magic Movers</h2>
            <Link href="/quote" className="btn-team-get-started">
              <span>Get started</span>
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="team-divider-line" />

          <div className="team-members-list">
            {leadershipTeam.map((member) => (
              <div key={member.name} className="team-member-row">
                <div className="team-member-photo-frame">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    className="team-member-img"
                  />
                </div>

                <div className="team-member-info-col">
                  <div className="team-member-header">
                    <h3 className="team-member-name">{member.name}</h3>
                    <span className="team-member-role">{member.role}</span>
                  </div>
                  <p className="team-member-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ── 9. PreFooter (Tailored solutions banner) ── */}
      <PreFooterSection />

      <style jsx>{`
        .about-page-wrapper {
          width: 100%;
          background: #EAF3FC;
          color: #0D1117;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          overflow-x: hidden;
        }

        /* ── 1. Magic Moving About Us Hero Section ── */
        .magic-about-hero-section {
          width: 100%;
          background: #EAF3FC;
          padding: 130px 0 30px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .magic-about-hero-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .magic-about-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 16px;
          background: #FFFFFF;
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 9999px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          color: #374151;
          margin-bottom: 24px;
        }

        .pill-info-icon {
          font-size: 13px;
          line-height: 1;
          color: #6B7280;
        }

        .magic-about-hero-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.8rem, 5.8vw, 4.8rem);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: #0D1117;
          margin: 0 auto 46px;
          text-align: center;
          max-width: 860px;
          padding: 0 20px;
        }

        /* Photo Gallery Row (Magic Moving Staggered Height Rhythm: Landscape 390x312 vs Portrait 365x488) */
        .magic-about-gallery-stage {
          width: 100%;
          overflow: hidden;
          padding: 16px 0 36px;
          position: relative;
          mask-image: linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%);
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%);
        }

        .magic-about-gallery-track {
          display: flex;
          align-items: center;
          gap: 20px;
          width: max-content;
          will-change: transform;
          animation: magicGalleryMarquee 42s linear infinite;
        }

        .magic-about-gallery-track:hover {
          animation-play-state: paused;
        }

        @keyframes magicGalleryMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .magic-gallery-card {
          flex-shrink: 0;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.07);
          background: #F3F4F6;
          position: relative;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
        }

        .magic-gallery-card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 18px 42px rgba(0, 0, 0, 0.13);
        }

        /* Landscape card: aspect ratio 1.266, base 390px x 312px */
        .magic-card-landscape {
          width: 390px;
          height: 312px;
        }

        /* Portrait card: aspect ratio 0.769, base 365px x 488px */
        .magic-card-portrait {
          width: 365px;
          height: 488px;
        }

        .magic-gallery-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* ── 2. Magic Moving Our Story Section ── */
        .magic-story-section {
          width: 100%;
          background: #EAF3FC;
          padding: 70px 24px 100px;
          text-align: center;
          box-sizing: border-box;
        }

        .magic-story-container {
          max-width: 1120px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .magic-story-pill {
          display: inline-flex;
          align-items: center;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          color: #4B5563;
          margin-bottom: 24px;
          letter-spacing: 0.02em;
        }

        .magic-story-statement {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2rem, 3.6vw, 3.2rem);
          font-weight: 400;
          line-height: 1.25;
          letter-spacing: -0.015em;
          color: #0D1117;
          text-align: center;
          max-width: 1040px;
          margin: 0 auto 52px;
          padding: 0 12px;
        }

        .magic-story-faded {
          color: #9CA3AF;
        }

        /* Centered Large Photo Card with Scroll Scaling */
        .magic-story-photo-card {
          width: 100%;
          max-width: 860px;
          height: clamp(340px, 36vw, 480px);
          border-radius: 28px;
          overflow: hidden;
          box-shadow: 0 18px 45px rgba(0, 0, 0, 0.08);
          background: #E5E7EB;
          transform: scale(0.86);
          transform-origin: center center;
          transition: transform 0.15s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        .magic-story-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        /* 3 Metric Cards below Lorry Photo (matching Magic Moving media_1794683681586_8bcda40d.png) */
        .magic-story-metrics-grid {
          width: 100%;
          max-width: 860px;
          margin: 24px auto 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          box-sizing: border-box;
        }

        .magic-metric-card {
          background: #FFFFFF;
          border: 1px solid rgba(1, 128, 212, 0.14);
          border-radius: 24px;
          padding: 38px 28px 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 190px;
          text-align: left;
          box-sizing: border-box;
          box-shadow: 0 4px 16px rgba(1, 128, 212, 0.05);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .magic-metric-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 32px rgba(1, 128, 212, 0.12);
        }

        .magic-metric-number {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(48px, 4.2vw, 64px);
          font-weight: 400;
          line-height: 1;
          color: #0D1117;
          margin-bottom: 24px;
          display: block;
        }

        .magic-metric-desc {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 14.5px;
          font-weight: 400;
          line-height: 1.5;
          color: #4B5563;
          margin: 0;
        }

        /* ── 3. Magic Moving-Style Mission, Vision & Values Section ── */
        .magic-mission-section {
          background: #EAF3FC;
          padding: 80px 24px 100px;
          width: 100%;
        }

        .magic-mission-container {
          max-width: 1240px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .magic-mission-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: #545454;
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 16px;
        }

        .magic-mission-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.8rem, 5vw, 4.2rem);
          font-weight: 400;
          color: #0D1117;
          text-align: center;
          margin: 0 0 48px;
          letter-spacing: -0.01em;
        }

        .magic-mission-stage-card {
          position: relative;
          width: 100%;
          max-width: 1200px;
          height: 560px;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
          background: #000000;
        }

        .magic-mission-stage-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .magic-mission-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.04) 0%, rgba(0, 0, 0, 0.3) 35%, rgba(0, 0, 0, 0.88) 80%, rgba(0, 0, 0, 0.96) 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 44px 52px;
          z-index: 2;
        }

        .magic-mission-progress-bar {
          display: flex;
          gap: 12px;
          width: 100%;
          margin-bottom: 30px;
        }

        .magic-progress-segment {
          flex: 1;
          height: 2.5px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 2px;
          overflow: hidden;
          position: relative;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .magic-progress-segment:hover {
          background: rgba(255, 255, 255, 0.5);
        }

        .magic-progress-fill {
          height: 100%;
          background: #FFFFFF;
          border-radius: 2px;
          transition: width 50ms linear;
        }

        .magic-mission-content-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 48px;
        }

        .magic-mission-tabs {
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-width: 170px;
          flex-shrink: 0;
        }

        .magic-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          border: 1px solid transparent;
          color: rgba(255, 255, 255, 0.65);
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 15px;
          font-weight: 500;
          padding: 8px 14px;
          border-radius: 100px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s ease;
          width: fit-content;
        }

        .magic-tab-btn:hover {
          color: #FFFFFF;
          background: rgba(255, 255, 255, 0.12);
        }

        .magic-tab-btn.active {
          color: #0D1117;
          background: #FFFFFF;
          font-weight: 600;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
        }

        .magic-tab-icon {
          font-size: 14px;
        }

        .magic-mission-statement-box {
          flex: 1;
          max-width: 860px;
        }

        .magic-mission-statement {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(1.4rem, 2.4vw, 2.15rem);
          line-height: 1.35;
          color: #FFFFFF;
          margin: 0;
          font-weight: 400;
          letter-spacing: -0.01em;
          transition: opacity 0.3s ease;
        }

        /* ── 4. Meet the Team Section (Drivelodge Inspo) ── */
        .team-drivelodge-section {
          background: #EAF3FC;
          padding: 80px 0 100px;
          width: 100%;
        }

        .team-drivelodge-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .team-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          gap: 20px;
        }

        .team-section-title {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(28px, 3.2vw, 42px);
          font-weight: 700;
          color: #0D1117;
          letter-spacing: -0.03em;
          margin: 0;
          line-height: 1.2;
        }

        .team-divider-line {
          width: 100%;
          height: 1px;
          background: rgba(1, 128, 212, 0.2);
          margin: 0 0 40px;
        }

        .team-members-list {
          display: flex;
          flex-direction: column;
        }

        .team-member-row {
          display: grid;
          grid-template-columns: 460px 1fr;
          gap: 48px;
          align-items: center;
          padding: 40px 0;
          border-bottom: 1px solid rgba(1, 128, 212, 0.14);
        }

        .team-member-row:first-child {
          padding-top: 0;
        }

        .team-member-photo-frame {
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 18px;
          overflow: hidden;
          background: #F1F5F9;
        }

        .team-member-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .team-member-info-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .team-member-header {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .team-member-name {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(24px, 2.2vw, 32px);
          font-weight: 700;
          color: #0D1117;
          margin: 0;
          letter-spacing: -0.025em;
        }

        .team-member-role {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #0180D4;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .team-member-bio {
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(14.5px, 1.05vw, 16px);
          font-weight: 400;
          line-height: 1.7;
          color: #4B5563;
          margin: 0;
        }

        /* ── 8. Partners (Client Logos) ── */
        .partners-section {
          width: 100%;
          max-width: 1240px;
          margin: 48px auto 0;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .partners-wrap {
          text-align: center;
          padding: 24px 0 32px;
        }

        .partners-heading {
          font-size: 14px;
          color: #64748B;
          margin: 0 0 24px;
          font-weight: 600;
          letter-spacing: -0.01em;
        }

        .partners-cards-wrapper {
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: center;
          width: 100%;
          overflow-x: auto;
          scrollbar-width: none;
          padding: 4px 0;
        }

        .partners-cards-wrapper::-webkit-scrollbar {
          display: none;
        }

        .partners-cards-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: nowrap;
          min-width: max-content;
        }

        .client-logo-card {
          width: 86px;
          height: 56px;
          border-radius: 12px;
          border: 1.5px solid #BAE6FD;
          background: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          flex-shrink: 0;
          cursor: pointer;
        }

        .client-logo-card:hover {
          transform: translateY(-2px);
          border-color: #0180D4;
          box-shadow: 0 6px 16px rgba(1, 128, 212, 0.16);
        }

        .client-logo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* ── Responsive ── */
        @media (max-width: 992px) {
          .magic-about-hero-section {
            padding: 110px 0 24px;
          }
          .magic-card-landscape {
            width: 320px;
            height: 256px;
          }
          .magic-card-portrait {
            width: 298px;
            height: 400px;
          }
          .magic-story-section {
            padding: 50px 20px 70px;
          }
          .magic-story-photo-card {
            height: 360px;
          }
          .magic-story-metrics-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .magic-metric-card {
            min-height: auto;
            padding: 30px 24px;
          }
          .magic-mission-stage-card {
            height: 520px;
          }
          .magic-mission-overlay {
            padding: 32px 28px;
          }
          .magic-mission-content-row {
            flex-direction: column;
            gap: 20px;
          }
          .magic-mission-tabs {
            flex-direction: row;
            flex-wrap: wrap;
            min-width: auto;
          }
          .team-member-row {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .team-member-photo-frame {
            max-width: 520px;
          }
        }

        @media (max-width: 768px) {
          .magic-about-hero-title {
            font-size: 2.6rem;
            margin-bottom: 32px;
          }
          .magic-story-statement {
            font-size: 1.85rem;
            margin-bottom: 36px;
          }
          .magic-mission-title {
            font-size: 2.5rem;
            margin-bottom: 32px;
          }
          .magic-mission-stage-card {
            height: 480px;
            border-radius: 20px;
          }
          .client-logo-card {
            width: 76px;
            height: 50px;
          }
        }

        @media (max-width: 640px) {
          .magic-about-hero-section {
            padding: 95px 0 20px;
          }
          .magic-about-hero-title {
            font-size: 2.2rem;
          }
          .magic-card-landscape {
            width: 260px;
            height: 208px;
          }
          .magic-card-portrait {
            width: 242px;
            height: 324px;
          }
          .magic-gallery-card {
            border-radius: 18px;
          }
          .magic-story-photo-card {
            height: 260px;
            border-radius: 20px;
          }
          .magic-mission-section {
            padding: 48px 16px 64px;
          }
          .magic-mission-overlay {
            padding: 24px 18px;
          }
          .magic-mission-statement {
            font-size: 1.35rem;
          }
          .team-header-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
        }
      `}</style>
    </div>
  )
}
