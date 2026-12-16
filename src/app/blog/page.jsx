'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Search, ArrowRight } from 'lucide-react'
import PreFooterSection from '../../components/home/PreFooterSection'
import { blogArticles, blogCategories } from '../../data/blogData'

export default function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [emailSubscribed, setEmailSubscribed] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (email.trim()) {
      const subscriberEmail = email.trim()
      setEmailSubscribed(true)
      setEmail('')

      try {
        const payload = {
          type: 'Newsletter Subscription',
          fullName: 'Blog Subscriber',
          email: subscriberEmail,
          phone: 'Not Provided',
          service: 'Blog Newsletter Updates',
          message: `New subscriber signed up for moving tips and relocation advice: ${subscriberEmail}`,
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
    }
  }

  // Filter articles based on category and search query
  const filteredArticles = blogArticles.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="blog-page-root">
      {/* ── 1. MAGIC MOVING BLOG HERO STAGE (MATCHING USER SCREENSHOT 1) ── */}
      <div className="magic-blog-hero-stage">
        <section className="magic-blog-hero-card">
          <div className="magic-blog-hero-bg">
            <img
              src="/images/about-hero-fleet-crew.webp"
              alt="Moving tips, guides & relocation advice - Magic Movers Crew and Fleet"
              className="magic-blog-hero-img"
              onError={(e) => {
                e.currentTarget.src = '/images/hero-scenic-magic-lorry.webp'
              }}
            />
            <div className="magic-blog-hero-overlay" aria-hidden="true" />
          </div>

          <div className="magic-blog-hero-container">
            <div className="magic-blog-hero-content">
              {/* Centered Blog Pill Badge */}
              <div className="blog-pill-badge-wrap">
                <span className="blog-pill-badge">
                  <span className="blog-badge-icon" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="9" y1="3" x2="9" y2="21"></line>
                    </svg>
                  </span>
                  <span>Blog</span>
                </span>
              </div>

              {/* Centered Large Serif H1 */}
              <h1 className="magic-blog-hero-h1">
                Moving tips, guides &amp;<br />
                relocation advice
              </h1>

              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '15px', maxWidth: '580px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                Actionable moving tips, apartment packing guides, and expert relocation advice for stress-free moves across Nairobi and Kenya. Explore our latest moving tips below.
              </p>

              {/* Centered Newsletter Subscribe Pill Bar */}
              <form onSubmit={handleSubscribe} className="blog-subscribe-bar">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="blog-subscribe-input"
                  aria-label="Email address for moving tips newsletter"
                />
                <button type="submit" className="blog-subscribe-btn">
                  {emailSubscribed ? 'Subscribed!' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>

      {/* ── 2. BLOG LISTING STAGE: SIDEBAR + POSTS GRID (MATCHING USER SCREENSHOT 2) ── */}
      <section className="blog-main-content-section">
        <div className="blog-main-container">
          <div className="blog-layout-split">
            {/* ── Left Sticky Sidebar: Search + Category Filter ── */}
            <aside className="blog-sidebar-col" aria-label="Blog Filters">
              {/* Search Bar */}
              <div className="blog-search-box">
                <Search size={16} className="search-icon" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search moving tips..."
                  className="blog-search-input"
                  aria-label="Search blog articles and moving tips"
                />
              </div>

              {/* Category Filter List */}
              <div className="blog-category-group">
                <h2 className="blog-category-heading">Moving Tips Categories</h2>
                <ul className="blog-category-list">
                  {blogCategories.map((cat) => {
                    const isSelected = selectedCategory === cat
                    return (
                      <li key={cat}>
                        <button
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`blog-category-pill-btn ${isSelected ? 'is-selected' : ''}`}
                        >
                          {cat}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </aside>

            {/* ── Right Content: 2-Column Blog Articles Grid ── */}
            <main className="blog-posts-col">
              {filteredArticles.length === 0 ? (
                <div className="blog-no-results">
                  <h3 className="no-results-title">No articles found</h3>
                  <p className="no-results-desc">
                    Try searching for another keyword or clear your category filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All')
                      setSearchQuery('')
                    }}
                    className="no-results-reset-btn"
                  >
                    View All Articles
                  </button>
                </div>
              ) : (
                <div className="blog-cards-grid">
                  {filteredArticles.map((post) => (
                    <article key={post.id} className="blog-article-card">
                      <Link href={`/blog/${post.slug}`} className="blog-card-link">
                        {/* Cover Image Frame */}
                        <div className="blog-card-img-wrap">
                          <img
                            src={post.image}
                            alt={`${post.title} - Magic Movers Kenya`}
                            className="blog-card-img"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.src = '/images/overview-residential-move.webp'
                            }}
                          />
                        </div>

                        {/* Card Content */}
                        <div className="blog-card-body">
                          <h3 className="blog-card-title">{post.title}</h3>
                          <div className="blog-card-meta">
                            <span className="blog-card-category">{post.category}</span>
                            <span className="meta-sep" aria-hidden="true">·</span>
                            <span className="blog-card-readtime">{post.readTime}</span>
                          </div>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      {/* ── 3. PRE-FOOTER SECTION (HOMEPAGE DESIGN) ── */}
      <PreFooterSection />

      {/* ── SCOPED CSS STYLING (EXACT REPLICA OF MAGIC MOVING TEMPLATE ON #EAF3FC) ── */}
      <style jsx>{`
        .blog-page-root {
          background-color: #EAF3FC;
          color: #0A1931;
          min-height: 100vh;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        /* ── 1. MAGIC MOVING BLOG HERO STAGE ── */
        .magic-blog-hero-stage {
          width: 100%;
          padding: 20px 24px 8px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          background: #EAF3FC;
        }

        .magic-blog-hero-card {
          position: relative;
          width: 100%;
          max-width: 1400px;
          height: 480px;
          min-height: 440px;
          border-radius: 28px;
          overflow: hidden;
          background: #000000;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.1);
          text-align: center;
        }

        .magic-blog-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border-radius: 28px;
          overflow: hidden;
          z-index: 1;
        }

        .magic-blog-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        .magic-blog-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.55) 50%, rgba(0, 0, 0, 0.8) 100%);
        }

        .magic-blog-hero-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 820px;
          padding: 40px 24px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
        }

        .magic-blog-hero-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
        }

        .blog-pill-badge-wrap {
          margin-bottom: 4px;
        }

        .blog-pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(12px);
          color: #FFFFFF;
          font-size: 0.84rem;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          letter-spacing: 0.02em;
        }

        .magic-blog-hero-h1 {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.4rem, 5vw, 4rem);
          font-weight: 400;
          color: #FFFFFF;
          margin: 0;
          line-height: 1.1;
          letter-spacing: -0.02em;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.4);
        }

        .blog-subscribe-bar {
          display: flex;
          align-items: center;
          background: #FFFFFF;
          border-radius: 9999px;
          padding: 5px 6px 5px 20px;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 8px 28px rgba(0, 0, 0, 0.22);
          margin-top: 8px;
          box-sizing: border-box;
        }

        .blog-subscribe-input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          font-size: 0.95rem;
          color: #0A1931;
          font-family: inherit;
        }

        .blog-subscribe-input::placeholder {
          color: #8C9BAE;
        }

        .blog-subscribe-btn {
          background: #000000;
          color: #FFFFFF;
          border: none;
          border-radius: 9999px;
          padding: 10px 22px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.15s ease;
          font-family: inherit;
        }

        .blog-subscribe-btn:hover {
          background: #0180D4;
          transform: scale(1.02);
        }

        /* ── 2. BLOG LISTING STAGE ── */
        .blog-main-content-section {
          padding: 60px 0 80px;
          background: #EAF3FC;
        }

        .blog-main-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .blog-layout-split {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 48px;
          align-items: flex-start;
        }

        /* ── Left Sidebar ── */
        .blog-sidebar-col {
          position: sticky;
          top: 90px;
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .blog-search-box {
          position: relative;
          width: 100%;
        }

        :global(.search-icon) {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #8C9BAE;
          pointer-events: none;
        }

        .blog-search-input {
          width: 100%;
          box-sizing: border-box;
          background: #FFFFFF;
          border: 1px solid rgba(1, 128, 212, 0.12);
          border-radius: 9999px;
          padding: 12px 18px 12px 42px;
          font-size: 0.95rem;
          color: #0A1931;
          outline: none;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(10, 25, 49, 0.03);
          font-family: inherit;
        }

        .blog-search-input:focus {
          border-color: #0180D4;
          box-shadow: 0 0 0 3px rgba(1, 128, 212, 0.15);
        }

        .blog-category-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .blog-category-heading {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 1.7rem;
          font-weight: 400;
          color: #0A1931;
          margin: 0 0 4px;
          letter-spacing: -0.01em;
        }

        .blog-category-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .blog-category-pill-btn {
          width: 100%;
          text-align: left;
          background: transparent;
          border: none;
          padding: 10px 16px;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 500;
          color: #5A6A80;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .blog-category-pill-btn:hover {
          background: rgba(255, 255, 255, 0.6);
          color: #0A1931;
        }

        .blog-category-pill-btn.is-selected {
          background: #FFFFFF;
          color: #0A1931;
          font-weight: 600;
          box-shadow: 0 2px 10px rgba(10, 25, 49, 0.05);
        }

        /* ── Right Posts Grid (2-Column Cards) ── */
        .blog-posts-col {
          width: 100%;
        }

        .blog-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }

        .blog-article-card {
          background: #FFFFFF;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(10, 25, 49, 0.05);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
          border: none;
        }

        .blog-article-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(10, 25, 49, 0.09);
        }

        .blog-card-link {
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .blog-card-img-wrap {
          width: 100%;
          height: 240px;
          overflow: hidden;
          background: #0A1931;
        }

        .blog-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s ease;
        }

        .blog-article-card:hover .blog-card-img {
          transform: scale(1.04);
        }

        .blog-card-body {
          padding: 24px 26px 28px;
          display: flex;
          flex-direction: column;
          flex: 1;
          justify-content: space-between;
          background: #FFFFFF;
        }

        .blog-card-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 1.45rem;
          font-weight: 400;
          color: #0A1931;
          line-height: 1.25;
          margin: 0 0 16px;
          letter-spacing: -0.01em;
          transition: color 0.18s ease;
        }

        .blog-article-card:hover .blog-card-title {
          color: #0180D4;
        }

        .blog-card-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.88rem;
          color: #7A8B9E;
        }

        .blog-card-category {
          color: #5A6A80;
          font-weight: 500;
        }

        .meta-sep {
          color: #A2B1C2;
        }

        .blog-card-readtime {
          color: #8C9BAE;
        }

        /* ── No Results State ── */
        .blog-no-results {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 48px;
          text-align: center;
          box-shadow: 0 4px 20px rgba(10, 25, 49, 0.05);
        }

        .no-results-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 1.8rem;
          font-weight: 400;
          color: #0A1931;
          margin: 0 0 10px;
        }

        .no-results-desc {
          font-size: 0.95rem;
          color: #5A6A80;
          margin: 0 0 20px;
        }

        .no-results-reset-btn {
          background: #0180D4;
          color: #FFFFFF;
          border: none;
          padding: 10px 22px;
          border-radius: 9999px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        /* ── Responsive Queries ── */
        @media (max-width: 960px) {
          .blog-layout-split {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .blog-sidebar-col {
            position: relative;
            top: 0;
          }
          .blog-category-list {
            flex-direction: row;
            flex-wrap: wrap;
          }
          .blog-category-pill-btn {
            width: auto;
          }
        }

        @media (max-width: 680px) {
          .blog-cards-grid {
            grid-template-columns: 1fr;
          }
          .magic-blog-hero-card {
            height: auto;
            min-height: 420px;
            padding: 30px 16px;
          }
          .magic-blog-hero-stage {
            padding: 12px 14px 4px;
          }
          .blog-subscribe-bar {
            flex-direction: column;
            border-radius: 20px;
            padding: 12px;
            gap: 10px;
          }
          .blog-subscribe-input {
            width: 100%;
            text-align: center;
          }
          .blog-subscribe-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  )
}
