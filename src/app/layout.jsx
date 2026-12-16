import '../index.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Script from 'next/script'
import StyledJsxRegistry from './registry'

export const metadata = {
  metadataBase: new URL('https://magicmoving.co.ke'),
  title: 'Moving Companies in Nairobi | Movers Nairobi | Magic Movers Kenya',
  description:
    'Looking for top moving companies in Nairobi? Magic Movers provides premier residential house moves, corporate office relocation, and secure storage across Kenya. Get a free quote today.',
  keywords:
    'moving companies in nairobi, movers in nairobi, movers nairobi, house movers nairobi, office relocation nairobi, best moving companies kenya, magic movers',
  authors: [{ name: 'Magic Movers Kenya' }],
  alternates: {
    canonical: 'https://magicmoving.co.ke/',
  },
  robots: 'index, follow',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    url: 'https://magicmoving.co.ke',
    title: 'Moving Companies in Nairobi | Movers Nairobi | Magic Movers Kenya',
    description:
      'Looking for top moving companies in Nairobi? Magic Movers provides premier residential house moves, corporate office relocation, and secure storage across Kenya.',
    images: ['https://magicmoving.co.ke/images/about-hero-fleet-crew.jpg'],
    siteName: 'Magic Movers',
    locale: 'en_KE',
  },
  twitter: {
    card: 'summary_large_image',
    url: 'https://magicmoving.co.ke',
    title: 'Moving Companies in Nairobi | Movers Nairobi | Magic Movers Kenya',
    description:
      'Looking for top moving companies in Nairobi? Magic Movers provides premier residential house moves, corporate office relocation, and secure storage across Kenya.',
    images: ['https://magicmoving.co.ke/images/about-hero-fleet-crew.jpg'],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'google-site-verification-pending',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-scenic-magic-lorry-mobile.webp"
          type="image/webp"
          media="(max-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-scenic-magic-lorry.webp"
          type="image/webp"
          media="(min-width: 769px)"
          fetchPriority="high"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': 'https://magicmoving.co.ke/#website',
                  url: 'https://magicmoving.co.ke',
                  name: 'Magic Moving Kenya',
                  description: 'Top-rated moving companies in Nairobi and nationwide relocation across Kenya',
                  publisher: {
                    '@id': 'https://magicmoving.co.ke/#organization',
                  },
                  inLanguage: 'en-KE',
                },
                {
                  '@type': ['MovingCompany', 'LocalBusiness', 'Organization'],
                  '@id': 'https://magicmoving.co.ke/#organization',
                  name: 'Magic Movers',
                  alternateName: 'Magic Moving Kenya',
                  url: 'https://magicmoving.co.ke',
                  logo: {
                    '@type': 'ImageObject',
                    url: 'https://magicmoving.co.ke/images/logo-magic-movers-light.png',
                    caption: 'Magic Movers Kenya Logo',
                  },
                  image: 'https://magicmoving.co.ke/images/about-hero-fleet-crew.jpg',
                  description:
                    'Premier professional moving company in Nairobi and across Kenya. White-glove residential house moving, corporate office relocations, long-distance inter-county transit, and secure storage.',
                  telephone: '+254728159980',
                  email: 'info@magicmoving.co.ke',
                  priceRange: 'KSh 14,000 - 45,000',
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Community Center, Opp. Quickmart, Bumbani Rd',
                    addressLocality: 'Nairobi',
                    addressRegion: 'Nairobi County',
                    postalCode: '00100',
                    addressCountry: 'KE',
                  },
                  geo: {
                    '@type': 'GeoCoordinates',
                    latitude: -1.2921,
                    longitude: 36.8219,
                  },
                  areaServed: [
                    { '@type': 'AdministrativeArea', name: 'Nairobi County' },
                    { '@type': 'AdministrativeArea', name: 'Kiambu County' },
                    { '@type': 'AdministrativeArea', name: 'Machakos County' },
                    { '@type': 'AdministrativeArea', name: 'Mombasa County' },
                    { '@type': 'Country', name: 'Kenya' },
                  ],
                  aggregateRating: {
                    '@type': 'AggregateRating',
                    ratingValue: '4.9',
                    reviewCount: '1240',
                    bestRating: '5',
                    worstRating: '1',
                  },
                  openingHoursSpecification: [
                    {
                      '@type': 'OpeningHoursSpecification',
                      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                      opens: '07:00',
                      closes: '20:00',
                    },
                  ],
                  sameAs: [
                    'https://www.facebook.com/magicmoverskenya',
                    'https://www.instagram.com/magicmoverskenya',
                  ],
                },
              ],
            }),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function updateNavScroll() {
                  var nav = document.querySelector('.engine-navbar-master');
                  if (!nav) return;
                  if (window.scrollY > 20) {
                    nav.classList.add('is-scrolled');
                  } else {
                    nav.classList.remove('is-scrolled');
                  }
                }
                window.addEventListener('scroll', updateNavScroll, { passive: true });
                document.addEventListener('DOMContentLoaded', updateNavScroll);
                updateNavScroll();
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <StyledJsxRegistry>
          <div id="google_translate_element" style={{ display: 'none' }}></div>
          <Navbar />
          <main>{children}</main>
          <Footer />

          <Script id="google-translate-init" strategy="lazyOnload">
            {`
              function googleTranslateElementInit() {
                new google.translate.TranslateElement({
                  pageLanguage: 'en',
                  includedLanguages: 'en,sw,fr,ar',
                  autoDisplay: false,
                }, 'google_translate_element');
              }
            `}
          </Script>
          <Script
            src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
            strategy="lazyOnload"
          />
        </StyledJsxRegistry>
      </body>
    </html>
  )
}
