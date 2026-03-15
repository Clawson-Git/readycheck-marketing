import { Fragment } from "react"
import { generatePageMetadata } from "@/lib/seo"
import { PRICING_TIERS, CTA_CONFIG } from "@/lib/constants"
import { CTAButton } from "@/components/ui/cta-button"
import { PricingToggle } from "./pricing-toggle"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Calculator,
  TrendingUp,
  Sparkles,
} from "lucide-react"

export const metadata = generatePageMetadata({
  title: "Pricing",
  description:
    "Simple, transparent pricing for ReadyCheck. Start free, upgrade when you are ready. Plans for solo consultants and agencies.",
  path: "/pricing",
})

/* ─── Feature comparison data ─── */
const COMPARISON_CATEGORIES = [
  {
    category: "Assessment Engine",
    features: [
      { name: "AI readiness scoring", free: true, starter: true, pro: true },
      { name: "Default question set", free: true, starter: true, pro: true },
      { name: "Industry templates", free: false, starter: "3 industries", pro: "All industries" },
      { name: "Custom questions", free: false, starter: false, pro: true },
      { name: "Assessment responses", free: "3 total", starter: "Unlimited", pro: "Unlimited" },
    ],
  },
  {
    category: "Reports & Branding",
    features: [
      { name: "Online results page", free: true, starter: true, pro: true },
      { name: "PDF report generation", free: false, starter: true, pro: true },
      { name: "Visual score charts", free: false, starter: true, pro: true },
      { name: "Co-branded experience", free: false, starter: true, pro: true },
      { name: "White-label custom domain", free: false, starter: false, pro: true },
      { name: "Custom logo upload", free: false, starter: false, pro: true },
    ],
  },
  {
    category: "Lead Capture & Pipeline",
    features: [
      { name: "Email gate before results", free: false, starter: true, pro: true },
      { name: "Shareable assessment link", free: true, starter: true, pro: true },
      { name: "Lead scoring", free: false, starter: true, pro: true },
      { name: "CRM webhook integration", free: false, starter: false, pro: true },
    ],
  },
  {
    category: "Platform & Support",
    features: [
      { name: "Dashboard analytics", free: false, starter: true, pro: true },
      { name: "Response tracking", free: false, starter: true, pro: true },
      { name: "Multi-assessment management", free: false, starter: false, pro: true },
      { name: "Team access", free: false, starter: false, pro: true },
      { name: "Email support (24hr)", free: false, starter: true, pro: true },
      { name: "Priority support + Slack", free: false, starter: false, pro: true },
    ],
  },
]

const PRICING_FAQ = [
  {
    question: "How does billing work?",
    answer:
      "Monthly plans are billed on the same date each month. Annual plans are billed once per year at a discounted rate (roughly 15% off). You can switch between monthly and annual at any time. All payments are processed securely through Stripe.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "If you are not satisfied within the first 14 days, we will issue a full refund. No questions, no runaround. After 14 days, you can cancel anytime and your plan remains active through the end of the billing period.",
  },
  {
    question: "Can I upgrade or downgrade at any time?",
    answer:
      "Yes. Upgrades take effect immediately and you will be prorated for the remainder of your billing cycle. Downgrades take effect at the start of your next billing period, so you keep your current features until then.",
  },
  {
    question: "What happens when I hit the 3-response limit on Free?",
    answer:
      "Your assessment link stays live, but new responses will not be processed until you upgrade. Existing data is preserved. Upgrade to Starter and all limits are removed instantly.",
  },
  {
    question: "Does the Pro plan support team collaboration?",
    answer:
      "Yes. Pro includes team access so multiple people in your agency can manage assessments, review leads, and generate reports. Each team member gets their own login.",
  },
]

function ComparisonCell({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-sm text-gray-700 font-medium">{value}</span>
  }
  if (value) {
    return (
      <svg className="w-5 h-5 text-brand-primary-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    )
  }
  return (
    <svg className="w-5 h-5 text-gray-300 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
    </svg>
  )
}

export default function PricingPage() {
  return (
    <div className="bg-white">
      {/* ─── Hero ─── */}
      <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="section-badge mb-6 inline-flex" data-reveal>
            <span className="section-badge-text">Pricing</span>
          </div>
          <h1 className="hero-headline mb-6" data-reveal data-reveal-delay="100">
            Simple pricing. Serious ROI.
          </h1>
          <p className="hero-subheadline max-w-2xl mx-auto" data-reveal data-reveal-delay="200">
            Start free. Upgrade when your first diagnostic converts a prospect into a paying engagement. That usually
            takes one prospect.
          </p>
        </div>
      </section>

      {/* ─── Pricing Cards (client component with toggle) ─── */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <PricingToggle tiers={PRICING_TIERS} ctaUrl={CTA_CONFIG.signUpUrl} />
      </section>

      {/* ─── Feature Comparison Table ─── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="section-intro" data-reveal>
            <h2 className="section-headline mb-4">Compare every feature</h2>
            <p className="section-description max-w-2xl mx-auto">
              See exactly what you get at each tier. No hidden limits, no surprise paywalls.
            </p>
          </div>

          <div className="overflow-x-auto" data-reveal data-reveal-delay="150">
            <table className="w-full border-collapse">
              {/* Header */}
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 pr-4 w-1/3 text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Feature
                  </th>
                  {PRICING_TIERS.map((tier) => (
                    <th
                      key={tier.id}
                      className={`py-4 px-4 text-center text-sm font-semibold uppercase tracking-wider ${
                        tier.isPopular ? "text-brand-primary-600" : "text-gray-500"
                      }`}
                    >
                      {tier.name}
                      {tier.isPopular && (
                        <span className="block text-[10px] font-bold text-brand-primary-500 mt-0.5">
                          POPULAR
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {COMPARISON_CATEGORIES.map((cat) => (
                  <Fragment key={cat.category}>
                    <tr>
                      <td
                        colSpan={4}
                        className="pt-8 pb-3 text-xs font-bold text-gray-400 uppercase tracking-widest"
                      >
                        {cat.category}
                      </td>
                    </tr>
                    {cat.features.map((feature) => (
                      <tr key={feature.name} className="border-b border-gray-100 hover:bg-white/60 transition-colors">
                        <td className="py-3.5 pr-4 text-sm text-gray-700">{feature.name}</td>
                        <td className="py-3.5 px-4 text-center">
                          <ComparisonCell value={feature.free} />
                        </td>
                        <td className="py-3.5 px-4 text-center bg-brand-primary-50/30">
                          <ComparisonCell value={feature.starter} />
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <ComparisonCell value={feature.pro} />
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── ROI Math ─── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="section-intro" data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">The Math</span>
            </div>
            <h2 className="section-headline mb-4">The ROI speaks for itself</h2>
            <p className="section-description max-w-2xl mx-auto">
              ReadyCheck is not a cost. It is lead generation infrastructure that pays for itself the first time a
              prospect says yes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8" data-reveal data-reveal-delay="150">
            {/* Consultant scenario */}
            <div className="premium-card group">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-primary-50 flex items-center justify-center">
                  <Calculator className="w-6 h-6 text-brand-primary-600" />
                </div>
                <div>
                  <h3 className="card-headline text-lg">Solo Consultant</h3>
                  <p className="text-sm text-gray-500">Starter plan at $39/mo</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-baseline justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Annual cost</span>
                  <span className="text-sm font-semibold text-gray-900">$468</span>
                </div>
                <div className="flex items-baseline justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">One engagement per quarter</span>
                  <span className="text-sm font-semibold text-gray-900">$15,000</span>
                </div>
                <div className="flex items-baseline justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Annual revenue from assessments</span>
                  <span className="text-sm font-semibold text-gray-900">$60,000</span>
                </div>
                <div className="flex items-baseline justify-between py-3 bg-brand-primary-50 rounded-xl px-4 -mx-4">
                  <span className="text-sm font-bold text-brand-primary-700">Return on investment</span>
                  <span className="text-xl font-bold text-brand-primary-600 flex items-center gap-1">
                    128x
                    <TrendingUp className="w-5 h-5" />
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4">
                Even one $15K engagement per quarter makes ReadyCheck a rounding error in your P&L.
              </p>
            </div>

            {/* Agency scenario */}
            <div className="premium-card group">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-accent-50 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-brand-accent-600" />
                </div>
                <div>
                  <h3 className="card-headline text-lg">Agency</h3>
                  <p className="text-sm text-gray-500">Pro plan at $79/mo</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-baseline justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Monthly cost</span>
                  <span className="text-sm font-semibold text-gray-900">$79</span>
                </div>
                <div className="flex items-baseline justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Assessments run per month</span>
                  <span className="text-sm font-semibold text-gray-900">10</span>
                </div>
                <div className="flex items-baseline justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">One converts to a $25K project</span>
                  <span className="text-sm font-semibold text-gray-900">$25,000</span>
                </div>
                <div className="flex items-baseline justify-between py-3 bg-brand-accent-50 rounded-xl px-4 -mx-4">
                  <span className="text-sm font-bold text-brand-accent-700">Return on investment</span>
                  <span className="text-xl font-bold text-brand-accent-600 flex items-center gap-1">
                    316x
                    <TrendingUp className="w-5 h-5" />
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4">
                Run 10 assessments a month at $79. If just one converts to a $25K project, that is 316x ROI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Audity Upsell ─── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50" data-reveal>
        <div className="max-w-3xl mx-auto text-center">
          <div className="premium-card !p-10 border-brand-primary-100">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-brand-accent-500" />
              <span className="text-sm font-semibold text-brand-accent-600 uppercase tracking-wider">
                Part of Something Bigger
              </span>
            </div>
            <h3 className="card-headline text-2xl mb-3">
              Need the full audit workflow?
            </h3>
            <p className="card-text max-w-xl mx-auto mb-6">
              ReadyCheck handles lead qualification. If you want the complete AI transformation audit, from
              readiness scoring through final deliverable, Audity includes ReadyCheck and takes you further.
            </p>
            <CTAButton href="https://auditynow.com" variant="outline" external>
              Explore Audity
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ─── Pricing FAQ ─── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="section-intro" data-reveal>
            <h2 className="section-headline mb-4">Questions about pricing</h2>
            <p className="section-description max-w-xl mx-auto">
              Straight answers. No fine print.
            </p>
          </div>

          <div data-reveal data-reveal-delay="150">
            <Accordion type="single" collapsible className="w-full">
              {PRICING_FAQ.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-b border-gray-200">
                  <AccordionTrigger className="text-left text-base font-semibold text-gray-900 hover:no-underline py-5">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed text-[15px]">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="premium-final-cta-section py-24 px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-headline mb-4">Start qualifying prospects today</h2>
          <p className="section-description max-w-xl mx-auto mb-10">
            Create your first diagnostic in minutes. Free plan, no credit card, no commitment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href={CTA_CONFIG.signUpUrl} size="lg">
              {CTA_CONFIG.primaryText}
            </CTAButton>
            <CTAButton href={CTA_CONFIG.demoUrl} variant="secondary" size="lg">
              {CTA_CONFIG.secondaryText}
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  )
}
