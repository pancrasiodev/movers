import React from 'react'
import SitemapView from '../../components/sitemap/SitemapView'

export const metadata = {
  title: 'HTML Sitemap & Directory | Movers in Nairobi | Magic Moving Kenya',
  description:
    'Complete directory and navigation for all Magic Moving services, locations, and relocation guides by certified movers in Nairobi and Kenya.',
  alternates: {
    canonical: 'https://magicmoving.co.ke/sitemap/',
  },
  openGraph: {
    title: 'HTML Sitemap & Moving Directory | Magic Moving Kenya',
    description: 'Complete directory of all Magic Moving relocation services, county destinations, and moving guides in Kenya.',
    url: 'https://magicmoving.co.ke/sitemap/',
    images: ['https://magicmoving.co.ke/images/about-hero-fleet-crew.jpg'],
    siteName: 'Magic Movers',
  },
  robots: 'index, follow',
}

export default function SitemapPage() {
  return <SitemapView />
}
