import posthog from 'posthog-js'

export const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || ''
export const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com'

export function initPostHog() {
  if (typeof window === 'undefined' || !POSTHOG_KEY) return

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    person_profiles: 'identified_only',
    capture_pageview: true,
    capture_pageleave: true,
  })
}

export function trackEvent(event: string, properties?: Record<string, unknown>) {
  if (typeof window === 'undefined' || !POSTHOG_KEY) return
  posthog.capture(event, properties)
}

// Predefined events for the marketing site
export const events = {
  ctaClick: (location: string) => trackEvent('cta_click', { location }),
  pricingView: (tier: string) => trackEvent('pricing_view', { tier }),
  pricingToggle: (billing: 'monthly' | 'annual') => trackEvent('pricing_toggle', { billing }),
  demoView: () => trackEvent('demo_view'),
  leadMagnetView: () => trackEvent('lead_magnet_view'),
  leadMagnetSignup: () => trackEvent('lead_magnet_signup'),
  faqExpand: (question: string) => trackEvent('faq_expand', { question }),
}
