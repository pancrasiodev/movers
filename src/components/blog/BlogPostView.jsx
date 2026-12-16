'use client'
import React from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpRight,
  Phone,
} from 'lucide-react'
import PreFooterSection from '../home/PreFooterSection'

export default function BlogPostView({ article, relatedArticles }) {
  if (!article) return null

  return (
    <div className="single-blog-root">
      {/* ── 1. MAGIC MOVING SINGLE POST HERO STAGE (MATCHING USER SCREENSHOT 3) ── */}
      <div className="magic-post-hero-stage">
        <section className="magic-post-hero-card">
          <div className="magic-post-hero-bg">
            <img
              src={article.image}
              alt={`${article.title} - Magic Movers Kenya`}
              className="magic-post-hero-img"
              onError={(e) => {
                e.currentTarget.src = '/images/story-truck-loading.webp'
              }}
            />
            <div className="magic-post-hero-overlay" aria-hidden="true" />
          </div>

          <div className="magic-post-hero-container">
            <div className="magic-post-hero-bottom-row">
              <div className="magic-post-hero-text-col">
                {/* Meta row: Date + Category pill badge */}
                <div className="post-hero-meta-row">
                  <span className="post-date-text">{article.date}</span>
                  <span className="post-category-pill">{article.category}</span>
                </div>

                {/* Main Serif Title */}
                <h1 className="magic-post-hero-h1">{article.title}</h1>

                {/* Author credit */}
                <div className="post-hero-author-row">
                  <span className="post-author-text">By {article.author}</span>
                  <span className="post-meta-dot" aria-hidden="true">·</span>
                  <span className="post-readtime-text">{article.readTime}</span>
                </div>
              </div>

              {/* Right Col: Back to Blog Link */}
              <div className="magic-post-hero-action-col">
                <Link href="/blog" className="magic-post-back-link">
                  <ArrowLeft size={16} />
                  <span>Back to Blog</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── 2. POST BODY WITH TABLE OF CONTENTS & CONTENT (MATCHING USER SCREENSHOT 4) ── */}
      <section className="post-content-section">
        <div className="post-content-container">
          <div className="post-layout-grid">
            {/* ── Left Sticky Table of Contents ── */}
            <aside className="post-toc-col" aria-label="Table of Contents">
              <div className="post-toc-card">
                <h2 className="toc-title">Table of Contents</h2>
                <nav className="toc-nav">
                  <ul className="toc-list">
                    {article.tableOfContents?.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`} className="toc-link">
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Mini Quick CTA inside sidebar */}
                <div className="toc-mini-cta">
                  <span className="toc-cta-kicker">NEED HELP MOVING?</span>
                  <p className="toc-cta-text">
                    Get an instant fixed-price quote from our certified craftsmen.
                  </p>
                  <Link href="/quote" className="toc-cta-btn">
                    <span>Get Free Quote</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </aside>

            {/* ── Right Prose Article Content ── */}
            <main className="post-prose-col">
              <article className="post-prose-card">
                {/* Sections matching Image 4 */}
                {article.sections?.map((sec, idx) => (
                  <section key={sec.id} id={sec.id} className="article-body-section">
                    <h2 className="article-serif-heading">{sec.heading}</h2>
                    <p className="article-body-paragraph">{sec.text}</p>

                    {/* In-Article Feature Image after Section 1 (Matching Image 4) */}
                    {idx === 0 && (
                      <div className="in-article-img-frame">
                        <img
                          src={article.contentImage || '/images/neighborhood-customer-home.webp'}
                          alt={`Moving and packing operations for ${article.title}`}
                          className="in-article-img"
                          loading="lazy"
                        />
                      </div>
                    )}
                  </section>
                ))}

                {/* ── Integrated White-Glove Moving CTA Section (User Requested) ── */}
                <div className="post-embedded-cta-card">
                  <div className="embedded-cta-left">
                    <span className="embedded-cta-badge">WHITE-GLOVE GUARANTEE</span>
                    <h3 className="embedded-cta-title">
                      Planning a move in Nairobi or across Kenya?
                    </h3>
                    <p className="embedded-cta-desc">
                      Our academy-certified specialists wrap every delicate furniture item, mirror, and flat screen with triple-layer protection blankets and zero scratches.
                    </p>
                    <div className="embedded-cta-buttons">
                      <Link href="/quote" className="cta-primary-btn">
                        <span>Book Certified Movers</span>
                        <ArrowUpRight size={16} />
                      </Link>
                      <a href="tel:0728159980" className="cta-phone-btn">
                        <Phone size={15} />
                        <span>Call 0728 159 980</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </main>
          </div>
        </div>
      </section>

      {/* ── 3. RELATED ARTICLES (MATCHING USER SCREENSHOT 5) ── */}
      <section className="related-articles-section">
        <div className="related-articles-container">
          <div className="related-articles-header">
            <h2 className="related-articles-title">Related articles</h2>
          </div>

          <div className="related-articles-grid">
            {relatedArticles.map((rel) => (
              <article key={rel.id} className="related-article-card">
                <Link href={`/blog/${rel.slug}`} className="related-card-link">
                  <div className="related-img-wrap">
                    <img
                      src={rel.image}
                      alt={`${rel.title} - Magic Movers Kenya`}
                      className="related-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="related-card-body">
                    <h3 className="related-card-title">{rel.title}</h3>
                    <div className="related-card-meta">
                      <span className="related-category">{rel.category}</span>
                      <span className="meta-sep" aria-hidden="true">·</span>
                      <span className="related-readtime">{rel.readTime}</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. PRE-FOOTER SECTION (HOMEPAGE DESIGN) ── */}
      <PreFooterSection />

      {/* ── SCOPED CSS STYLING (EXACT #EAF3FC PALETTE & INSTRUMENT SERIF TYPOGRAPHY) ── */}
      <style jsx>{`
        .single-blog-root {
          background-color: #EAF3FC;
          color: #0A1931;
          min-height: 100vh;
          font-family: 'Host Grotesk', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        /* ── 1. MAGIC MOVING SINGLE POST HERO STAGE ── */
        .magic-post-hero-stage {
          width: 100%;
          padding: 20px 24px 8px;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          background: #EAF3FC;
        }

        .magic-post-hero-card {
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
          justify-content: flex-end;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.1);
        }

        .magic-post-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border-radius: 28px;
          overflow: hidden;
          z-index: 1;
        }

        .magic-post-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        .magic-post-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.45) 50%, rgba(0, 0, 0, 0.88) 100%);
        }

        .magic-post-hero-container {
          position: relative;
          z-index: 2;
          width: 100%;
          padding: 0 48px 48px;
          box-sizing: border-box;
        }

        .magic-post-hero-bottom-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
        }

        .magic-post-hero-text-col {
          max-width: 820px;
        }

        .post-hero-meta-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
        }

        .post-date-text {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.85);
          font-weight: 500;
        }

        .post-category-pill {
          display: inline-block;
          font-size: 0.82rem;
          font-weight: 600;
          color: #FFFFFF;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(8px);
          padding: 4px 14px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.25);
        }

        .magic-post-hero-h1 {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.4rem, 4.8vw, 3.8rem);
          font-weight: 400;
          color: #FFFFFF;
          margin: 0;
          line-height: 1.1;
          letter-spacing: -0.02em;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.5);
        }

        .post-hero-author-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 16px;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.85);
        }

        .post-meta-dot {
          color: rgba(255, 255, 255, 0.5);
        }

        .magic-post-hero-action-col {
          flex-shrink: 0;
        }

        .magic-post-back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.9);
          text-decoration: none;
          transition: all 0.2s ease;
          padding: 8px 18px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(8px);
        }

        .magic-post-back-link:hover {
          color: #FFFFFF;
          background: rgba(255, 255, 255, 0.25);
          transform: translateX(-3px);
        }

        /* ── 2. POST CONTENT WITH TABLE OF CONTENTS ── */
        .post-content-section {
          padding: 60px 0 80px;
          background: #EAF3FC;
        }

        .post-content-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .post-layout-grid {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 48px;
          align-items: flex-start;
        }

        /* ── Sticky Table of Contents Card ── */
        .post-toc-col {
          position: sticky;
          top: 90px;
        }

        .post-toc-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 32px 28px;
          box-shadow: 0 4px 20px rgba(10, 25, 49, 0.05);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .toc-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 1.6rem;
          font-weight: 400;
          color: #0A1931;
          margin: 0;
          letter-spacing: -0.01em;
        }

        .toc-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .toc-link {
          display: block;
          font-size: 0.92rem;
          color: #5A6A80;
          text-decoration: none;
          line-height: 1.45;
          padding: 6px 10px;
          border-radius: 8px;
          transition: all 0.2s ease;
        }

        .toc-link:hover {
          color: #0180D4;
          background: #EAF3FC;
          transform: translateX(3px);
        }

        .toc-mini-cta {
          margin-top: 10px;
          padding-top: 20px;
          border-top: 1px solid #EEF2F6;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .toc-cta-kicker {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #0180D4;
        }

        .toc-cta-text {
          font-size: 0.88rem;
          color: #5A6A80;
          line-height: 1.45;
          margin: 0;
        }

        .toc-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #0A1931;
          color: #FFFFFF;
          font-size: 0.88rem;
          font-weight: 600;
          padding: 8px 16px;
          border-radius: 9999px;
          text-decoration: none;
          width: fit-content;
          margin-top: 6px;
          transition: all 0.2s ease;
        }

        .toc-cta-btn:hover {
          background: #0180D4;
        }

        /* ── Right Prose Article Content ── */
        .post-prose-col {
          width: 100%;
        }

        .post-prose-card {
          background: #FFFFFF;
          border-radius: 24px;
          padding: 48px 52px;
          box-shadow: 0 4px 20px rgba(10, 25, 49, 0.05);
        }

        .article-body-section {
          margin-bottom: 40px;
        }

        .article-serif-heading {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 2.1rem;
          font-weight: 400;
          color: #0A1931;
          margin: 0 0 16px;
          line-height: 1.2;
          letter-spacing: -0.01em;
          scroll-margin-top: 100px;
        }

        .article-body-paragraph {
          font-size: 1.05rem;
          color: #4A5B70;
          line-height: 1.75;
          margin: 0 0 20px;
        }

        .in-article-img-frame {
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
          margin: 28px 0 36px;
          box-shadow: 0 6px 24px rgba(10, 25, 49, 0.06);
        }

        .in-article-img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: cover;
        }

        /* ── Integrated White-Glove Moving CTA Section ── */
        .post-embedded-cta-card {
          background: #EAF3FC;
          border-radius: 20px;
          padding: 40px 36px;
          margin-top: 48px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .embedded-cta-badge {
          display: inline-block;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #0180D4;
          background: #FFFFFF;
          padding: 4px 12px;
          border-radius: 9999px;
          width: fit-content;
        }

        .embedded-cta-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 2rem;
          font-weight: 400;
          color: #0A1931;
          margin: 4px 0 0;
          line-height: 1.2;
        }

        .embedded-cta-desc {
          font-size: 1rem;
          color: #5A6A80;
          line-height: 1.6;
          margin: 0;
          max-width: 620px;
        }

        .embedded-cta-buttons {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 14px;
          flex-wrap: wrap;
        }

        .cta-primary-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0180D4;
          color: #FFFFFF;
          font-size: 0.95rem;
          font-weight: 600;
          padding: 12px 24px;
          border-radius: 9999px;
          text-decoration: none;
          transition: all 0.2s ease;
          box-shadow: 0 4px 14px rgba(1, 128, 212, 0.25);
        }

        .cta-primary-btn:hover {
          background: #0066B8;
          transform: translateY(-2px);
        }

        .cta-phone-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FFFFFF;
          color: #0A1931;
          font-size: 0.95rem;
          font-weight: 500;
          padding: 12px 22px;
          border-radius: 9999px;
          text-decoration: none;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(10, 25, 49, 0.05);
        }

        .cta-phone-btn:hover {
          background: #0A1931;
          color: #FFFFFF;
        }

        /* ── 3. RELATED ARTICLES (MATCHING USER SCREENSHOT 5) ── */
        .related-articles-section {
          padding: 60px 0 80px;
          background: #EAF3FC;
        }

        .related-articles-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .related-articles-header {
          margin-bottom: 32px;
        }

        .related-articles-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 400;
          color: #0A1931;
          margin: 0;
          letter-spacing: -0.02em;
        }

        .related-articles-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }

        .related-article-card {
          background: #FFFFFF;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(10, 25, 49, 0.05);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .related-article-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(10, 25, 49, 0.09);
        }

        .related-card-link {
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .related-img-wrap {
          width: 100%;
          height: 240px;
          overflow: hidden;
          background: #0A1931;
        }

        .related-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s ease;
        }

        .related-article-card:hover .related-img {
          transform: scale(1.04);
        }

        .related-card-body {
          padding: 24px 26px 28px;
          display: flex;
          flex-direction: column;
          flex: 1;
          justify-content: space-between;
          background: #FFFFFF;
        }

        .related-card-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 1.45rem;
          font-weight: 400;
          color: #0A1931;
          line-height: 1.25;
          margin: 0 0 16px;
          letter-spacing: -0.01em;
          transition: color 0.18s ease;
        }

        .related-article-card:hover .related-card-title {
          color: #0180D4;
        }

        .related-card-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.88rem;
          color: #7A8B9E;
        }

        .related-category {
          color: #5A6A80;
          font-weight: 500;
        }

        .related-readtime {
          color: #8C9BAE;
        }

        /* ── RESPONSIVE DESIGN ── */
        @media (max-width: 960px) {
          .post-layout-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .post-toc-col {
            position: relative;
            top: 0;
          }
          .related-articles-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .magic-post-hero-stage {
            padding: 12px 14px 4px;
          }
          .magic-post-hero-card {
            height: auto;
            min-height: 440px;
          }
          .magic-post-hero-container {
            padding: 0 20px 28px;
          }
          .magic-post-hero-bottom-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }
          .post-prose-card {
            padding: 28px 22px;
          }
          .embedded-cta-buttons {
            flex-direction: column;
            width: 100%;
          }
          .cta-primary-btn,
          .cta-phone-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  )
}
