import React from 'react'
import { locationsData } from '../../data/locationsData'
import LocationPageView from '../../components/locations/LocationPageView'

const location = locationsData['movers-in-thika']

export const metadata = {
  title: location.pageTitle,
  description: location.metaDescription,
  keywords: [
    'movers in thika',
    'movers thika greens',
    'house movers thika',
    'relocation services thika',
    'movers juja',
    'thika superhighway moving',
    'office movers thika',
  ],
  alternates: {
    canonical: 'https://magicmoving.co.ke/movers-in-thika/',
  },
  openGraph: {
    title: location.pageTitle,
    description: location.metaDescription,
    url: 'https://magicmoving.co.ke/movers-in-thika/',
    images: [{ url: '/images/hero-convoy-sunset-hd.webp' }],
  },
}

export default function MoversInThikaPage() {
  return <LocationPageView location={location} />
}
