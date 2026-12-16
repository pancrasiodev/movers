import { blogArticles } from '../data/blogData'
import { locationsData } from '../data/locationsData'
import { servicesData } from '../data/servicesData'

export const dynamic = 'force-static'

export default function sitemap() {
  const baseUrl = 'https://magicmoving.co.ke'
  const currentDate = new Date().toISOString()

  // 1. Core Pages
  const coreRoutes = [
    { url: `${baseUrl}/`, lastModified: currentDate, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/services/`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/locations/`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/blog/`, lastModified: currentDate, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/quote/`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/contact/`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/about/`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/about/testimonials/`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/gallery/`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/academy/`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/faq/`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/sitemap/`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.7 },
  ]

  // 2. Services Pages
  const serviceRoutes = Object.keys(servicesData).map((slug) => ({
    url: `${baseUrl}/services/${slug}/`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  // 3. Location Pages (both under /locations/ and root aliases)
  const locationRoutes = Object.keys(locationsData).map((slug) => ({
    url: `${baseUrl}/locations/${slug}/`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  const rootLocationAliases = ['movers-in-nairobi', 'movers-in-kiambu', 'movers-in-thika', 'movers-in-kenya'].map(
    (slug) => ({
      url: `${baseUrl}/${slug}/`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    })
  )

  // 4. Blog Post Pages
  const blogRoutes = blogArticles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}/`,
    lastModified: currentDate,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [...coreRoutes, ...serviceRoutes, ...locationRoutes, ...rootLocationAliases, ...blogRoutes]
}
