export const metadata = {
  title: 'Move Day Gallery & Fleet | Premier Movers in Nairobi | Magic Moving',
  description:
    'Explore high-resolution move day photos of Magic Moving, trusted movers in Nairobi. View our enclosed truck fleet, professional packing crew, and crated goods.',
  alternates: {
    canonical: 'https://magicmoving.co.ke/gallery/',
  },
  openGraph: {
    title: 'Move Day Gallery & Fleet | Premier Movers in Nairobi | Magic Moving',
    description: 'High-resolution relocation gallery showing our closed-body fleet, certified packing specialists, and real move days.',
    url: 'https://magicmoving.co.ke/gallery/',
    images: ['https://magicmoving.co.ke/images/about-hero-fleet-crew.jpg'],
    siteName: 'Magic Movers',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Move Day Gallery & Fleet | Premier Movers in Nairobi | Magic Moving',
    description: 'High-resolution relocation gallery showing our closed-body fleet, certified packing specialists, and real move days.',
    images: ['https://magicmoving.co.ke/images/about-hero-fleet-crew.jpg'],
  },
  robots: 'index, follow',
}

export default function GalleryLayout({ children }) {
  return children
}
