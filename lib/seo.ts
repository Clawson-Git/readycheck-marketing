import { Metadata } from 'next'
import { SITE_CONFIG } from './constants'

export function generatePageMetadata({
  title,
  description,
  path = '',
}: {
  title: string
  description?: string
  path?: string
}): Metadata {
  const fullTitle = title === 'Home'
    ? `${SITE_CONFIG.siteName} - AI Readiness Assessment Tool`
    : `${title} | ${SITE_CONFIG.siteName}`
  const desc = description || SITE_CONFIG.description
  const url = `${SITE_CONFIG.siteUrl}${path}`

  return {
    title: fullTitle,
    description: desc,
    keywords: SITE_CONFIG.keywords,
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE_CONFIG.siteName,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
    },
    alternates: {
      canonical: url,
    },
  }
}

export function generateStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_CONFIG.siteName,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.siteUrl,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: '0',
      highPrice: '79',
      priceCurrency: 'USD',
      offerCount: '3',
    },
  }
}
