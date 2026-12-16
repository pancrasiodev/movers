export const CMS_URL = 'https://cms.bluegifthosting.com/wp-json/wp/v2'

// In-memory cache and promise deduplication map
const memoryCache = new Map()
const inFlightRequests = new Map()

const CACHE_TTL_MS = 15 * 60 * 1000 // 15 minutes

function getSessionCache(key) {
  try {
    if (typeof window === 'undefined') return null
    const raw = sessionStorage.getItem(`cms_cache_${key}`)
    if (!raw) return null
    const { data, timestamp } = JSON.parse(raw)
    if (Date.now() - timestamp > CACHE_TTL_MS) {
      sessionStorage.removeItem(`cms_cache_${key}`)
      return null
    }
    return data
  } catch {
    return null
  }
}

function setSessionCache(key, data) {
  try {
    if (typeof window === 'undefined') return
    sessionStorage.setItem(
      `cms_cache_${key}`,
      JSON.stringify({ data, timestamp: Date.now() })
    )
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Fetch a CMS endpoint with in-memory & session caching and request deduplication.
 */
export async function fetchCMS(endpointOrUrl) {
  const url = endpointOrUrl.startsWith('http')
    ? endpointOrUrl
    : `${CMS_URL}${endpointOrUrl.startsWith('/') ? '' : '/'}${endpointOrUrl}`

  // 1. Check in-memory cache
  if (memoryCache.has(url)) {
    const cached = memoryCache.get(url)
    if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return cached.data
    }
    memoryCache.delete(url)
  }

  // 2. Check session storage cache
  const sessionData = getSessionCache(url)
  if (sessionData) {
    memoryCache.set(url, { data: sessionData, timestamp: Date.now() })
    return sessionData
  }

  // 3. Deduplicate in-flight promises
  if (inFlightRequests.has(url)) {
    return inFlightRequests.get(url)
  }

  const promise = (async () => {
    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`CMS fetch error: ${response.status} ${response.statusText}`)
      }
      const data = await response.json()

      // Cache the result
      memoryCache.set(url, { data, timestamp: Date.now() })
      setSessionCache(url, data)

      // Automatically index sub-resources by slug for instant single-item access
      if (Array.isArray(data)) {
        if (url.includes('/posts')) {
          data.forEach((item) => {
            if (item.slug) {
              const slugUrl = `${CMS_URL}/posts?slug=${item.slug}&_embed`
              const singleData = [item]
              memoryCache.set(slugUrl, { data: singleData, timestamp: Date.now() })
              setSessionCache(slugUrl, singleData)
            }
          })
        } else if (url.includes('/case-studies')) {
          data.forEach((item) => {
            if (item.slug) {
              const slugUrl = `${CMS_URL}/case-studies?slug=${item.slug}`
              const singleData = [item]
              memoryCache.set(slugUrl, { data: singleData, timestamp: Date.now() })
              setSessionCache(slugUrl, singleData)
            }
          })
        }
      }

      return data
    } finally {
      inFlightRequests.delete(url)
    }
  })()

  inFlightRequests.set(url, promise)
  return promise
}

/**
 * Prefetch all primary WordPress resources (posts, portfolio, case studies)
 * in parallel in the background.
 */
export function prefetchCMS() {
  const endpoints = [
    `${CMS_URL}/posts?per_page=100&_embed`,
    `${CMS_URL}/portfolio?per_page=100`,
    `${CMS_URL}/case-studies?per_page=100`,
    `${CMS_URL}/case-studies?per_page=3`,
  ]

  return Promise.allSettled(
    endpoints.map((url) => {
      // If already cached, don't refetch
      if (memoryCache.has(url) || getSessionCache(url)) {
        return Promise.resolve()
      }
      return fetchCMS(url).catch((err) => {
        console.warn(`[Prefetch] Error prefetching ${url}:`, err)
      })
    })
  )
}

// Prefetch specific categories or individual slugs on hover
export function prefetchPost(slug) {
  if (!slug) return
  return fetchCMS(`${CMS_URL}/posts?slug=${slug}&_embed`).catch(() => {})
}

export function prefetchCaseStudy(slug) {
  if (!slug) return
  return fetchCMS(`${CMS_URL}/case-studies?slug=${slug}`).catch(() => {})
}