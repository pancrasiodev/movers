import React from 'react'
import { notFound } from 'next/navigation'
import { locationsData, locationAliases, allLocationSlugs } from '../../../data/locationsData'
import LocationPageView from '../../../components/locations/LocationPageView'

export async function generateStaticParams() {
  return allLocationSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params
  const rawSlug = resolvedParams?.slug?.toLowerCase()
  const resolvedSlug = locationAliases[rawSlug] || rawSlug
  const location = locationsData[resolvedSlug]

  if (!location) {
    return {
      title: 'Location Not Found | Magic Movers Kenya',
    }
  }

  return {
    title: location.pageTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `https://magicmoving.co.ke/locations/${resolvedSlug}/`,
    },
    openGraph: {
      title: location.pageTitle,
      description: location.metaDescription,
      url: `https://magicmoving.co.ke/locations/${resolvedSlug}/`,
      images: [{ url: location.heroImage }],
      siteName: 'Magic Movers',
    },
    twitter: {
      card: 'summary_large_image',
      title: location.pageTitle,
      description: location.metaDescription,
      images: [location.heroImage],
    },
  }
}

export default async function DynamicLocationPage({ params }) {
  const resolvedParams = await params
  const rawSlug = resolvedParams?.slug?.toLowerCase()
  const resolvedSlug = locationAliases[rawSlug] || rawSlug
  const location = locationsData[resolvedSlug]

  if (!location) {
    notFound()
  }

  return <LocationPageView location={location} />
}
