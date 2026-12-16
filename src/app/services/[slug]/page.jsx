import React from 'react'
import { notFound } from 'next/navigation'
import { servicesData, serviceAliases, allServiceSlugs } from '../../../data/servicesData'
import ServiceDetailView from '../../../components/services/ServiceDetailView'

export async function generateStaticParams() {
  return allServiceSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params
  const rawSlug = resolvedParams?.slug?.toLowerCase()
  const resolvedSlug = serviceAliases[rawSlug] || rawSlug
  const service = servicesData[resolvedSlug]

  if (!service) {
    return {
      title: 'Service Not Found | Magic Movers Kenya',
    }
  }

  return {
    title: service.pageTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `https://magicmoving.co.ke/services/${resolvedSlug}/`,
    },
    openGraph: {
      title: service.pageTitle,
      description: service.metaDescription,
      url: `https://magicmoving.co.ke/services/${resolvedSlug}/`,
      images: [{ url: service.heroImage }],
      siteName: 'Magic Movers',
    },
    twitter: {
      card: 'summary_large_image',
      title: service.pageTitle,
      description: service.metaDescription,
      images: [service.heroImage],
    },
  }
}

export default async function DynamicServicePage({ params }) {
  const resolvedParams = await params
  const rawSlug = resolvedParams?.slug?.toLowerCase()
  const resolvedSlug = serviceAliases[rawSlug] || rawSlug
  const service = servicesData[resolvedSlug]

  if (!service) {
    notFound()
  }

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    name: service.title,
    provider: {
      '@type': 'MovingCompany',
      name: 'Magic Movers',
      url: 'https://magicmoving.co.ke',
      telephone: '+254728159980',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Kenya',
    },
    description: service.metaDescription,
    url: `https://magicmoving.co.ke/services/${resolvedSlug}/`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <ServiceDetailView service={service} />
    </>
  )
}
