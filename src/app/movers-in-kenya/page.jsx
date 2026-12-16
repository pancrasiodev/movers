import React from 'react'
import { locationsData } from '../../data/locationsData'
import LocationPageView from '../../components/locations/LocationPageView'

const location = locationsData['movers-in-kenya']

export const metadata = {
  title: location.pageTitle,
  description: location.metaDescription,
  keywords: [
    'movers in kenya',
    'moving company kenya',
    'long distance movers kenya',
    'inter-county moving kenya',
    'nairobi to mombasa movers',
    'nairobi to kisumu movers',
    'best movers in kenya',
    'goods in transit insurance kenya',
  ],
  alternates: {
    canonical: 'https://magicmoving.co.ke/movers-in-kenya/',
  },
  openGraph: {
    title: location.pageTitle,
    description: location.metaDescription,
    url: 'https://magicmoving.co.ke/movers-in-kenya/',
    images: [{ url: '/images/hero-convoy-sunset.webp' }],
  },
}

export default function MoversInKenyaPage() {
  return <LocationPageView location={location} />
}
