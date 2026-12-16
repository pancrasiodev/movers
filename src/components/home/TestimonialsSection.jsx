'use client'
import React, { useState } from 'react'
import { ArrowRight, ArrowLeft, Star, Quote, CheckCircle2 } from 'lucide-react'

const testimonialsData = [
  {
    id: 1,
    quote: '"Absolute moving perfection! The crew arrived on the dot at 7:30 AM with fresh boxes and clean blankets. They handled my glass dining table and oversized sectional sofa without a single scratch. They even reassembled our king bed before dinner!"',
    name: 'Kariuki Muriuki',
    role: 'Homeowner · Moved Karen to Runda',
    avatar: '/images/Mary.webp',
    rating: 5,
    tag: '3-Bedroom Home Move',
  },
  {
    id: 2,
    quote: '"We relocated our entire 35-person dental clinic over a single weekend. All heavy clinical chairs, sensitive autoclave machinery, and office IT stations were safely transferred and reconnected by Monday 8:00 AM without zero clinic downtime."',
    name: 'Dr. Mary Mwangi',
    role: 'Founder, RubySmiles Clinic · Westlands to Upper Hill',
    avatar: '/images/Mary.webp',
    rating: 5,
    tag: 'Commercial Clinic Relocation',
  },
  {
    id: 3,
    quote: '"Moving across country from Nairobi to Mombasa felt intimidating until we hired this team. They provided real-time satellite GPS tracking of the truck the entire highway drive, and the goods arrived pristine. Their flat-rate price was 100% honest."',
    name: 'Kefas Ndung\'u',
    role: 'Operations Director, Air Muj · Nairobi to Mombasa',
    avatar: '/images/kefas.webp',
    rating: 5,
    tag: 'Interstate Coastline Move',
  },
  {
    id: 4,
    quote: '"Their packing crew is like artists. Every wine glass was double-wrapped, paintings were protected in heavy wooden corners, and clothes stayed hanging inside wardrobe cartons. Best moving investment we have ever made."',
    name: 'Mwaniki Gitau',
    role: 'Editor, The Crony · Kileleshwa to Lavington',
    avatar: '/images/mwaniki.webp',
    rating: 5,
    tag: 'White-Glove VIP Packing',
  },
  {
    id: 5,
    quote: '"Courteous, polite, and insanely fast. What would have taken my family a whole exhausting week of back pain was completed in just 4.5 hours flat. Zero hidden fees and genuinely friendly team members."',
    name: 'Pancrasio Kariuki',
    role: 'Tech Architect · Kilimani to Kiambu Road',
    avatar: '/images/pancrasio.webp',
    rating: 5,
    tag: 'Apartment Move',
  },
]

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0)

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % testimonialsData.length)
  }

  // Show 3 testimonials cyclically
  const visible = [
    testimonialsData[startIndex % testimonialsData.length],
    testimonialsData[(startIndex + 1) % testimonialsData.length],
    testimonialsData[(startIndex + 2) % testimonialsData.length],
  ]

  return (
    <section className="testimonials-section-wrapper" id="reviews">
      <div className="testimonials-section-container">
        {/* Header Row */}
        <div className="testimonials-header-flex">
          <div>
            <span className="testimonials-eyebrow">VERIFIED REPUTATION</span>
            <h2 className="testimonials-title">What Our Clients Say About Us</h2>
            <p className="testimonials-subtitle">
              Over 15,000 satisfied home and corporate relocations across the country.
            </p>
          </div>

          <div className="testimonials-score-pill">
            <div className="score-top">
              <span className="score-val">4.9 / 5</span>
              <div className="score-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="#E1FB00" color="#E1FB00" />
                ))}
              </div>
            </div>
            <span className="score-lbl">Over 1,200+ Google Reviews</span>
          </div>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="testimonials-cards-grid">
          {visible.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="testimonial-card">
              <div className="card-top-info">
                <span className="review-tag">{item.tag}</span>
                <div className="stars-row">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={13} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>
              </div>

              <p className="testimonial-quote">{item.quote}</p>

              <div className="testimonial-author-wrap">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="testimonial-avatar"
                />
                <div>
                  <h4 className="testimonial-name">{item.name}</h4>
                  <p className="testimonial-role">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="testimonials-nav-wrap">
          <button
            type="button"
            onClick={handlePrev}
            className="testimonials-nav-btn"
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="testimonials-nav-btn"
            aria-label="Next testimonial"
          >
            <ArrowRight size={16} />
          </button>
          <span className="nav-counter">
            Showing {((startIndex % testimonialsData.length) + 1)} - {(((startIndex + 2) % testimonialsData.length) + 1)} of {testimonialsData.length}
          </span>
        </div>
      </div>

      <style jsx>{`
        .testimonials-section-wrapper {
          background: #FFFFFF;
          padding: 80px 0;
          width: 100%;
          border-top: 1px solid #E2E8F0;
        }

        .testimonials-section-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .testimonials-eyebrow {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #23A783;
          margin-bottom: 10px;
          display: block;
        }

        .testimonials-title {
          font-family: 'Sora', sans-serif;
          font-size: clamp(2rem, 3.8vw, 2.75rem);
          font-weight: 800;
          color: #0D1117;
          letter-spacing: -0.03em;
          margin-bottom: 8px;
        }

        .testimonials-subtitle {
          font-size: 15px;
          color: #6B7280;
          margin-bottom: 0;
        }

        .testimonials-header-flex {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 36px;
          flex-wrap: wrap;
        }

        .testimonials-score-pill {
          background: #0D1117;
          color: #FFFFFF;
          border-radius: 16px;
          padding: 12px 22px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
        }

        .score-top {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .score-val {
          font-family: 'Sora', sans-serif;
          font-size: 1.45rem;
          font-weight: 800;
          line-height: 1;
          color: #FFFFFF;
        }

        .score-stars {
          display: flex;
          gap: 2px;
        }

        .score-lbl {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #94A3B8;
          margin-top: 4px;
        }

        .testimonials-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          margin-bottom: 28px;
        }

        .testimonial-card {
          background: #F7F5F1;
          border-radius: 20px;
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 270px;
          border: 1px solid rgba(0, 0, 0, 0.03);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .testimonial-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.06);
        }

        .card-top-info {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .review-tag {
          font-size: 10px;
          font-weight: 800;
          color: #23A783;
          background: rgba(35, 167, 131, 0.1);
          padding: 3px 8px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .stars-row {
          display: flex;
          gap: 2px;
        }

        .testimonial-quote {
          font-size: 13.5px;
          line-height: 1.68;
          color: #2D3748;
          margin: 0 0 22px 0;
          font-style: normal;
        }

        .testimonial-author-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .testimonial-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #FFFFFF;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
        }

        .testimonial-name {
          font-family: 'Sora', sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: #0D1117;
          margin: 0 0 2px 0;
        }

        .testimonial-role {
          font-size: 11.5px;
          color: #6B7280;
          margin: 0;
        }

        .testimonials-nav-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .testimonials-nav-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: #F7F5F1;
          border: 1px solid rgba(0, 0, 0, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #0D1117;
          transition: all 0.2s ease;
        }

        .testimonials-nav-btn:hover {
          background: #0D1117;
          color: #FFFFFF;
        }

        .nav-counter {
          font-size: 12px;
          color: #64748B;
          font-weight: 600;
          margin-left: 8px;
        }

        @media (max-width: 991px) {
          .testimonials-section-container {
            padding: 32px 20px 36px;
            border-radius: 20px;
          }
          .testimonials-cards-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `}</style>
    </section>
  )
}
