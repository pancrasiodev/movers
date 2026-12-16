export const dynamic = 'force-static'

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/'],
    },
    sitemap: 'https://magicmoving.co.ke/sitemap.xml',
    host: 'https://magicmoving.co.ke',
  }
}
