/**
 * Composable for consistent per-page SEO.
 * Handles: title, description, Open Graph, Twitter card, canonical URL, robots.
 *
 * Usage:
 *   useSeo({ title: 'Page Title', description: '...', image: '/og/...' })
 */

interface SeoOptions {
  /** Page title — appended with " — Bloomé" automatically */
  title: string
  /** Meta description — recommended 120–160 chars */
  description: string
  /** Absolute or root-relative path to OG image (1200×630). Defaults to site OG image. */
  image?: string
  /** Canonical URL path, e.g. "/shop/garden-bouquet". Defaults to current route. */
  canonicalPath?: string
  /** Set to "noindex, nofollow" for private/transactional pages */
  robots?: string
  /** OG type — "website" or "product" or "article". Defaults to "website". */
  ogType?: string
}

export function useSeo(options: SeoOptions) {
  const route = useRoute()
  const config = useRuntimeConfig()

  const siteUrl = config.public.siteUrl as string
  const fullTitle = `${options.title} — Bloomé`
  const canonicalUrl = `${siteUrl}${options.canonicalPath ?? route.path}`
  const ogImage = options.image
    ? (options.image.startsWith('http') ? options.image : `${siteUrl}${options.image}`)
    : `${siteUrl}/og-default.jpg`

  useSeoMeta({
    // Core
    title: fullTitle,
    description: options.description,
    robots: options.robots ?? 'index, follow',

    // Open Graph
    ogTitle: fullTitle,
    ogDescription: options.description,
    ogImage,
    ogUrl: canonicalUrl,
    ogType: (options.ogType as any) ?? 'website',
    ogSiteName: 'Bloomé',
    ogLocale: 'en_US',

    // Twitter card
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: options.description,
    twitterImage: ogImage,
    twitterSite: '@bloome_studio',
  })

  useHead({
    link: [
      { rel: 'canonical', href: canonicalUrl },
    ],
  })
}
