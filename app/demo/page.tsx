import { Palette, Share2, Clock, BarChart3, Play } from "lucide-react"
import { CTAButton } from "@/components/ui/cta-button"
import { CTA_CONFIG } from "@/lib/constants"
import { generatePageMetadata } from "@/lib/seo"

export const metadata = generatePageMetadata({
  title: "Demo",
  description:
    "See ReadyCheck in action. Watch how consultants and agencies create branded AI readiness assessments, share them with prospects, and receive scored lead data in minutes.",
  path: "/demo",
})

const steps = [
  {
    number: 1,
    title: "Create your branded assessment",
    description:
      "Choose an industry template or build your own. Add your logo, colors, and domain. Takes less than five minutes.",
    icon: Palette,
  },
  {
    number: 2,
    title: "Share the link with prospects",
    description:
      "Send a single link via email, LinkedIn, or embed it on your website. No downloads, no logins for your prospects.",
    icon: Share2,
  },
  {
    number: 3,
    title: "Prospects complete the 10-minute assessment",
    description:
      "They answer targeted questions across strategy, technology, people, and implementation. Professional, branded, and built to earn trust before you get on the phone.",
    icon: Clock,
  },
  {
    number: 4,
    title: "Receive scored results and qualified lead data",
    description:
      "You get a readiness score, category breakdown, and full contact details. Sent to your CRM automatically via webhook.",
    icon: BarChart3,
  },
]

export default function DemoPage() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-primary-50/40 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">Product Demo</span>
            </div>
          </div>
          <h1
            className="hero-headline mb-6"
            data-reveal
            data-reveal-delay="100"
          >
            See ReadyCheck in action
          </h1>
          <p
            className="hero-subheadline max-w-2xl mx-auto"
            data-reveal
            data-reveal-delay="200"
          >
            Watch how a single assessment link turns cold prospects into
            qualified, scored leads with their AI readiness data already in your
            CRM.
          </p>
        </div>
      </section>

      {/* Video / Demo Placeholder */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-reveal
            data-reveal-delay="300"
            className="relative rounded-2xl border-2 border-brand-primary-300 overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(52,211,153,0.04) 50%, rgba(16,185,129,0.06) 100%)",
            }}
          >
            <div className="flex flex-col items-center justify-center py-28 sm:py-36 px-8">
              <div className="w-20 h-20 rounded-full bg-brand-primary-500 flex items-center justify-center shadow-lg shadow-brand-primary-500/30 mb-6">
                <Play size={36} className="text-white ml-1" />
              </div>
              <p className="text-xl font-semibold text-gray-800 mb-2">
                Interactive demo coming soon
              </p>
              <p className="text-gray-500 text-sm max-w-md text-center">
                We are building a hands-on walkthrough so you can experience
                the full assessment flow yourself. In the meantime, book a live
                walkthrough below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll See */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-intro" data-reveal>
            <h2 className="section-headline mb-4">
              What You&apos;ll See
            </h2>
            <p className="section-description max-w-2xl mx-auto">
              Four steps from setup to qualified lead. No complex integrations,
              no long onboarding.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className="premium-card"
                  data-reveal
                  data-reveal-delay={String(step.number * 100)}
                >
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0">
                      <div className="premium-step-badge">
                        <span className="premium-step-badge-text">
                          Step {step.number}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-brand-primary-50 flex items-center justify-center">
                          <Icon
                            size={20}
                            className="text-brand-primary-600"
                          />
                        </div>
                        <h3 className="card-headline text-lg">
                          {step.title}
                        </h3>
                      </div>
                      <p className="card-text">{step.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Dual CTA */}
      <section className="premium-final-cta-section py-20 sm:py-28">
        <div
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          data-reveal
        >
          <h2 className="section-headline mb-4">Ready to try it?</h2>
          <p className="section-description mb-10 max-w-xl mx-auto">
            Create your first branded assessment in under five minutes. Or book
            a walkthrough and we will show you everything live.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CTAButton href={CTA_CONFIG.signUpUrl} size="lg">
              Create Free Assessment
            </CTAButton>
            <CTAButton
              href={CTA_CONFIG.bookingUrl}
              variant="outline"
              size="lg"
            >
              Book a Walkthrough
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  )
}
