import React from 'react'
import LocationsDirectoryView from '../../components/locations/LocationsDirectoryView'

export const metadata = {
  title: 'Moving Locations in Kenya | Nairobi, Kiambu, Thika & Nationwide | Magic Movers',
  description:
    'Explore professional moving coverage across Kenya: Movers in Nairobi, Movers in Kiambu, Movers in Thika, and nationwide inter-county relocations. 100% Goods-in-Transit insurance and transparent pricing.',
  alternates: {
    canonical: 'https://magicmoving.co.ke/locations/',
  },
  openGraph: {
    title: 'Moving Locations in Kenya | Nairobi, Kiambu, Thika & Nationwide | Magic Movers',
    description:
      'Explore professional moving coverage across Kenya: Movers in Nairobi, Movers in Kiambu, Movers in Thika, and nationwide inter-county relocations.',
    url: 'https://magicmoving.co.ke/locations/',
    images: [{ url: '/images/hero-convoy-sunset-hd.webp' }],
    siteName: 'Magic Movers',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Moving Locations in Kenya | Nairobi, Kiambu, Thika & Nationwide | Magic Movers',
    description:
      'Explore professional moving coverage across Kenya: Movers in Nairobi, Movers in Kiambu, Movers in Thika, and nationwide inter-county relocations.',
    images: ['/images/hero-convoy-sunset-hd.webp'],
  },
}

export default function LocationsPage() {
  return <LocationsDirectoryView />
}
