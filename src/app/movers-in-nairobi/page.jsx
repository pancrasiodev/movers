import React from 'react'
import { locationsData } from '../../data/locationsData'
import LocationPageView from '../../components/locations/LocationPageView'

const location = locationsData['movers-in-nairobi']

export const metadata = {
  title: location.pageTitle,
  description: location.metaDescription,
  keywords: [
    'movers in nairobi',
    'house moving nairobi',
    'office relocation nairobi',
    'professional movers nairobi',
    'best movers westlands',
    'movers kilimani',
    'karen movers',
    'moving company nairobi',
  ],
  alternates: {
    canonical: 'https://magicmoving.co.ke/movers-in-nairobi/',
  },
  openGraph: {
    title: location.pageTitle,
    description: location.metaDescription,
    url: 'https://magicmoving.co.ke/movers-in-nairobi/',
    images: [{ url: '/images/hero-magic-fleet-hd.webp' }],
    siteName: 'Magic Movers',
  },
  twitter: {
    card: 'summary_large_image',
    title: location.pageTitle,
    description: location.metaDescription,
    images: ['/images/hero-magic-fleet-hd.webp'],
  },
}

export default function MoversInNairobiPage() {
  return <LocationPageView location={location} />
}
