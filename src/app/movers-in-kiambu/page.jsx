import React from 'react'
import { locationsData } from '../../data/locationsData'
import LocationPageView from '../../components/locations/LocationPageView'

const location = locationsData['movers-in-kiambu']

export const metadata = {
  title: location.pageTitle,
  description: location.metaDescription,
  keywords: [
    'movers in kiambu',
    'movers ruaka',
    'movers kiambu road',
    'movers ruiru',
    'movers kikuyu',
    'house movers kiambu county',
    'gated community moving kiambu',
  ],
  alternates: {
    canonical: 'https://magicmoving.co.ke/movers-in-kiambu/',
  },
  openGraph: {
    title: location.pageTitle,
    description: location.metaDescription,
    url: 'https://magicmoving.co.ke/movers-in-kiambu/',
    images: [{ url: '/images/hero-scenic-magic-lorry.jpg' }],
  },
}

export default function MoversInKiambuPage() {
  return <LocationPageView location={location} />
}
