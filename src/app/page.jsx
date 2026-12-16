'use client'
import React from 'react'
import {
  HeroSection,
  ServiceOverview,
  ServicesShowcase,
  ProcessSection,
  KeyBenefitsSection,
  WhyChooseUs,
  MeetMagicMoversSection,
  GoogleReviewsSection,
  FaqSection,
  PreFooterSection,
} from '../components/home'

export default function Home() {
  const handleHeroQuote = (quoteData) => {
    const el = document.getElementById('prefooter')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="home-moving-page">
      {/* 1. Hero Section & Magic Moving Clients Strip Card */}
      <HeroSection onGetQuote={handleHeroQuote} />

      {/* 2. Specialized Moving & Relocation Services Showcase */}
      <ServicesShowcase />

      {/* 4. Track Record Section */}
      <ProcessSection />

      {/* 5. Our Process 3-Step Timeline Section */}
      <KeyBenefitsSection />

      {/* 6. Meet Magic Movers Cinematic Video Section */}
      <MeetMagicMoversSection videoSrc="https://youtu.be/4bS-7cGUtG4" />

      {/* 7b. Verified Google Customer Reviews Showcase */}
      <GoogleReviewsSection />

      {/* 8. FAQs: Questions? Glad you asked */}
      <FaqSection />

      {/* 9. Tailored Solutions Pre-Footer Call to Action */}
      <PreFooterSection />

      <style jsx global>{`
        .home-moving-page {
          background: #FFFFFF;
          min-height: 100vh;
          width: 100%;
        }
      `}</style>
    </div>
  )
}