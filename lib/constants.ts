export const SITE_CONFIG = {
  siteName: 'ReadyCheck',
  siteUrl: 'https://readycheck.ai',
  description: 'AI readiness diagnostic for consultants and agencies. Score prospects, capture leads, and close bigger engagements.',
  tagline: 'Your prospects won\'t tell you their real AI readiness. ReadyCheck will.',
  keywords: [
    'AI readiness assessment',
    'AI readiness scorecard',
    'consultant lead generation',
    'agency lead magnet',
    'white-label assessment',
    'AI transformation',
    'client qualification tool',
    'AI consulting tools',
  ],
}

export const CTA_CONFIG = {
  signUpUrl: '#',
  primaryText: 'Create Your Free Diagnostic',
  secondaryText: 'See How It Works',
  secondaryUrl: '/features',
  demoUrl: '#',
  bookingUrl: '#',
}

export const HEADER_NAV_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/demo', label: 'Demo' },
  { href: '/ai-readiness-questions', label: 'Free Questions' },
] as const

export const FOOTER_LINKS = {
  product: [
    { href: '/features', label: 'Features' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/demo', label: 'Demo' },
    { href: '/ai-readiness-questions', label: 'Free Questions' },
  ],
  audience: [
    { href: '/pricing', label: 'For Solo Consultants' },
    { href: '/pricing', label: 'For Agencies' },
    { href: '/pricing', label: 'For Consulting Teams' },
  ],
  resources: [
    { href: '/ai-readiness-questions', label: 'AI Readiness Question Bank' },
    { href: 'https://auditynow.com', label: 'Audity (Full Audit Platform)', external: true },
  ],
  legal: [
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-of-service', label: 'Terms of Service' },
  ],
}

export interface PricingTier {
  id: string
  name: string
  price: number
  annualPrice?: number
  description: string
  persona: string
  features: string[]
  cta: string
  isPopular?: boolean
  isFree?: boolean
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    description: 'Try it out. No credit card.',
    persona: 'Perfect for testing the waters',
    features: [
      '3 assessment responses (forever)',
      'Basic readiness scoring',
      'Default question set',
      'ReadyCheck branding',
    ],
    cta: 'Start Free',
    isFree: true,
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 39,
    annualPrice: 33,
    description: 'Everything a solo consultant needs.',
    persona: 'Perfect for solo consultants',
    features: [
      'Unlimited assessment responses',
      'Branded PDF reports',
      '3 industry templates',
      'Lead capture gate',
      'Co-branded experience',
      'Email support (24hr)',
    ],
    cta: 'Get Started',
    isPopular: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 79,
    annualPrice: 66,
    description: 'White-label everything. Plug into your CRM.',
    persona: 'Built for agencies and teams',
    features: [
      'Everything in Starter',
      'White-label custom domain',
      'Custom assessment questions',
      'CRM webhook integration',
      'Multi-assessment management',
      'Priority support + Slack',
    ],
    cta: 'Go Pro',
  },
]

export const FAQ_ITEMS = [
  {
    question: 'Will my prospects actually fill this out?',
    answer: 'Yes. The assessment takes about 10 minutes, requires no login or account creation, and looks like a professional tool from your firm. Prospects get immediate value (their readiness score and report), so there is a clear reason to complete it. This is not a survey people ignore. It is a diagnostic they want the results of.',
  },
  {
    question: 'How is this different from a Google Form or Typeform?',
    answer: 'ReadyCheck is not a form builder. It is a scoring engine built specifically for AI readiness. Responses are analyzed against a four-dimensional framework (strategy, technology, people, implementation) and delivered as a branded PDF report. Generic tools can collect answers. They cannot diagnose readiness or generate scored reports. Try doing that with a Typeform.',
  },
  {
    question: 'Can I build this myself?',
    answer: 'You could. Expect to spend 40+ hours building the questionnaire, scoring logic, PDF generation, email gating, branding layer, and hosting. Then maintain it. ReadyCheck gives you all of that in 5 minutes for $39/mo. The math is simple.',
  },
  {
    question: 'Do my clients see the ReadyCheck brand?',
    answer: 'On the Pro plan, no. White-label domain and custom branding make it look like your own tool. On Starter, it is co-branded. On Free, ReadyCheck branding is visible.',
  },
  {
    question: 'Can I customize the assessment questions?',
    answer: 'Pro plan includes a custom question editor. Starter uses industry templates (currently 3 industries). Free uses the default assessment.',
  },
  {
    question: 'How does the CRM webhook work?',
    answer: 'When a prospect completes an assessment, ReadyCheck sends the lead data (name, email, company, readiness score, category scores) to your CRM via a standard webhook. Works with HubSpot, Salesforce, GoHighLevel, and any webhook-compatible system.',
  },
  {
    question: 'Can my agency run multiple assessments for different clients?',
    answer: 'Yes. The Pro plan supports multi-assessment management, so your team can run separate branded assessments for each client engagement. Each one gets its own shareable link, branding, and response tracking.',
  },
  {
    question: 'What if I already use Audity?',
    answer: 'ReadyCheck works on its own as a lead qualification diagnostic. It also plugs into Audity if you want the full AI transformation audit workflow. If you already use Audity, ReadyCheck is included.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Better than a trial. The Free plan is forever, no credit card required. Create 3 scorecards, see the results, decide if it fits your practice.',
  },
]
