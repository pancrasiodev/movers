'use client'
import React from 'react'
import Link from 'next/link'
import { Truck, MapPin, BookOpen, ShieldCheck, ChevronRight, ArrowUpRight } from 'lucide-react'
import { servicesData } from '../../data/servicesData'
import { locationsData } from '../../data/locationsData'
import { blogArticles } from '../../data/blogData'

export default function SitemapView() {
  const serviceKeys = Object.keys(servicesData)
  const locationKeys = Object.keys(locationsData)

  return (
    <div className="sitemap-page-wrapper">
      <div className="sitemap-container">
        {/* Breadcrumbs */}
        <div className="sitemap-breadcrumbs">
          <Link href="/">Home</Link>
          <ChevronRight size={14} />
          <span>Sitemap Directory</span>
        </div>

        {/* Header */}
        <header className="sitemap-header">
          <span className="sitemap-pill">SITE DIRECTORY</span>
          <h1 className="sitemap-title">Magic Moving Directory &amp; Sitemap</h1>
          <p className="sitemap-subtitle">
            Explore all relocation services, inter-county destinations, packing advice, and customer resources provided by Magic Moving, the premier movers in Nairobi serving all 47 counties in Kenya. As trusted movers in Nairobi, we ensure every move is organized, punctual, and safe.
          </p>
        </header>

        {/* Section Grid */}
        <div className="sitemap-grid">
          {/* 1. Relocation Services */}
          <div className="sitemap-card">
            <div className="card-header">
              <div className="card-icon-box">
                <Truck size={22} color="#0180D4" />
              </div>
              <h2 className="card-title">Relocation Services</h2>
            </div>
            <ul className="sitemap-link-list">
              <li>
                <Link href="/services/" className="sitemap-item-link hub-link">
                  <span>All Relocation Services Overview</span>
                  <ArrowUpRight size={14} />
                </Link>
              </li>
              {serviceKeys.map((slug) => {
                const s = servicesData[slug]
                return (
                  <li key={slug}>
                    <Link href={`/services/${slug}/`} className="sitemap-item-link">
                      <span>{s.title}</span>
                    </Link>
                    <p className="item-desc">{s.tagline || s.description?.slice(0, 75)}...</p>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* 2. Service Locations */}
          <div className="sitemap-card">
            <div className="card-header">
              <div className="card-icon-box">
                <MapPin size={22} color="#0180D4" />
              </div>
              <h2 className="card-title">Locations &amp; Coverage</h2>
            </div>
            <ul className="sitemap-link-list">
              <li>
                <Link href="/locations/" className="sitemap-item-link hub-link">
                  <span>Kenya Coverage Directory</span>
                  <ArrowUpRight size={14} />
                </Link>
              </li>
              {locationKeys.map((slug) => {
                const loc = locationsData[slug]
                return (
                  <li key={slug}>
                    <Link href={`/locations/${slug}/`} className="sitemap-item-link">
                      <span>{loc.name}</span>
                    </Link>
                    <p className="item-desc">{loc.metaDesc?.slice(0, 75)}...</p>
                  </li>
                )
              })}
              <li style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid #E2E8F0' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Regional Hub Shortlinks:</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                  <Link href="/locations/nairobi/" style={{ fontSize: '13px', color: '#0180D4' }}>Nairobi</Link>
                  <span style={{ color: '#CBD5E1' }}>•</span>
                  <Link href="/locations/kiambu/" style={{ fontSize: '13px', color: '#0180D4' }}>Kiambu</Link>
                  <span style={{ color: '#CBD5E1' }}>•</span>
                  <Link href="/locations/thika/" style={{ fontSize: '13px', color: '#0180D4' }}>Thika</Link>
                  <span style={{ color: '#CBD5E1' }}>•</span>
                  <Link href="/locations/kenya/" style={{ fontSize: '13px', color: '#0180D4' }}>Kenya</Link>
                </div>
              </li>
            </ul>
          </div>

          {/* 3. Moving Tips & Blog */}
          <div className="sitemap-card">
            <div className="card-header">
              <div className="card-icon-box">
                <BookOpen size={22} color="#0180D4" />
              </div>
              <h2 className="card-title">Moving Guides &amp; Blog</h2>
            </div>
            <ul className="sitemap-link-list">
              <li>
                <Link href="/blog/" className="sitemap-item-link hub-link">
                  <span>Moving Advice &amp; Tips Home</span>
                  <ArrowUpRight size={14} />
                </Link>
              </li>
              {blogArticles.map((art) => (
                <li key={art.slug}>
                  <Link href={`/blog/${art.slug}/`} className="sitemap-item-link">
                    <span>{art.title}</span>
                  </Link>
                  <p className="item-desc">{art.excerpt?.slice(0, 75)}...</p>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Company & Support */}
          <div className="sitemap-card">
            <div className="card-header">
              <div className="card-icon-box">
                <ShieldCheck size={22} color="#0180D4" />
              </div>
              <h2 className="card-title">Company &amp; Resources</h2>
            </div>
            <ul className="sitemap-link-list">
              <li>
                <Link href="/about/" className="sitemap-item-link">
                  <span>About Magic Moving</span>
                </Link>
                <p className="item-desc">Our story, certified crew, fleet, and standards.</p>
              </li>
              <li>
                <Link href="/about/testimonials/" className="sitemap-item-link">
                  <span>Client Testimonials</span>
                </Link>
                <p className="item-desc">Verified Google reviews and corporate recommendations.</p>
              </li>
              <li>
                <Link href="/gallery/" className="sitemap-item-link">
                  <span>Fleet &amp; Work Gallery</span>
                </Link>
                <p className="item-desc">High-resolution photos of active relocations and trucks.</p>
              </li>
              <li>
                <Link href="/academy/" className="sitemap-item-link">
                  <span>Magic Moving Academy</span>
                </Link>
                <p className="item-desc">Professional moving skills and safety certification.</p>
              </li>
              <li>
                <Link href="/faq/" className="sitemap-item-link">
                  <span>Frequently Asked Questions</span>
                </Link>
                <p className="item-desc">Pricing, insurance, moving timelines, and packing tips.</p>
              </li>
              <li>
                <Link href="/contact/" className="sitemap-item-link">
                  <span>Contact Our Dispatch Team</span>
                </Link>
                <p className="item-desc">Direct phone, WhatsApp, and Nairobi headquarters address.</p>
              </li>
              <li>
                <Link href="/quote/" className="sitemap-item-link hub-link">
                  <span>Get Free Move Quote</span>
                  <ArrowUpRight size={14} />
                </Link>
                <p className="item-desc">Custom transparent moving cost estimate within 2 hours.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <style jsx>{`
        .sitemap-page-wrapper {
          background-color: #EAF3FC;
          min-height: 100vh;
          padding: 120px 24px 80px;
          font-family: 'Host Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .sitemap-container {
          max-width: 1280px;
          margin: 0 auto;
        }
        .sitemap-breadcrumbs {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #64748B;
          margin-bottom: 24px;
        }
        .sitemap-breadcrumbs a {
          color: #64748B;
          text-decoration: none;
          transition: color 0.2s;
        }
        .sitemap-breadcrumbs a:hover {
          color: #0180D4;
        }
        .sitemap-header {
          margin-bottom: 48px;
        }
        .sitemap-pill {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #0180D4;
          background: rgba(1, 128, 212, 0.1);
          padding: 6px 14px;
          border-radius: 9999px;
          margin-bottom: 16px;
        }
        .sitemap-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: clamp(2.4rem, 4.5vw, 3.8rem);
          font-weight: 400;
          color: #072042;
          line-height: 1.15;
          margin: 0 0 16px 0;
          letter-spacing: -0.02em;
        }
        .sitemap-subtitle {
          font-size: 16px;
          color: #475569;
          line-height: 1.6;
          max-width: 720px;
          margin: 0;
        }
        .sitemap-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 28px;
        }
        .sitemap-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 32px 28px;
          box-shadow: 0 4px 20px rgba(7, 32, 66, 0.04);
          display: flex;
          flex-direction: column;
        }
        .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #E2E8F0;
        }
        .card-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(1, 128, 212, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .card-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 1.4rem;
          font-weight: 400;
          color: #072042;
          margin: 0;
        }
        .sitemap-link-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .sitemap-item-link {
          font-size: 14.5px;
          font-weight: 700;
          color: #072042;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.15s ease;
        }
        .sitemap-item-link:hover {
          color: #0180D4;
        }
        .sitemap-item-link.hub-link {
          color: #0180D4;
          font-weight: 800;
        }
        .item-desc {
          font-size: 12.5px;
          color: #64748B;
          margin: 3px 0 0 0;
          line-height: 1.45;
        }
        @media (max-width: 768px) {
          .sitemap-page-wrapper {
            padding: 100px 16px 60px;
          }
          .sitemap-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
