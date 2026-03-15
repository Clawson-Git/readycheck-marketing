import Link from "next/link"
import {
  Share2,
  BarChart3,
  FileText,
  UserCheck,
  Building2,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Quote,
  Sparkles,
  Download,
} from "lucide-react"
import { CTAButton } from "@/components/ui/cta-button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PRICING_TIERS, FAQ_ITEMS, CTA_CONFIG } from "@/lib/constants"

export default function Home() {
  return (
    <>
      {/* ───────────────── 1. HERO ───────────────── */}
      <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary-50 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-accent-50 rounded-full blur-3xl opacity-30 translate-y-1/3 -translate-x-1/4" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="opacity-0 animate-appear">
            <div className="section-badge mb-8 inline-flex">
              <span className="section-badge-text">AI Readiness Diagnostic</span>
            </div>
          </div>

          <h1 className="hero-headline max-w-4xl mx-auto mb-6 opacity-0 animate-appear delay-200">
            Your prospects won&apos;t tell you their real AI readiness.{" "}
            <span className="text-brand-primary">ReadyCheck will.</span>
          </h1>

          <p className="hero-subheadline max-w-2xl mx-auto mb-4 opacity-0 animate-appear delay-400">
            Stop walking into discovery calls blind. Send one link. Get a scored readiness profile, a captured lead, and the credibility to charge what you&apos;re worth.
          </p>
          <p className="text-base font-semibold text-brand-primary-600 mb-10 opacity-0 animate-appear delay-600">
            Not a survey. A diagnostic.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-appear delay-800">
            <CTAButton href={CTA_CONFIG.signUpUrl} size="lg">
              {CTA_CONFIG.primaryText}
            </CTAButton>
            <CTAButton href={CTA_CONFIG.secondaryUrl} variant="secondary" size="lg">
              {CTA_CONFIG.secondaryText}
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ───────────────── 2. SOCIAL PROOF BAR ───────────────── */}
      <section className="border-y border-gray-100 bg-gray-50/50 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-brand-secondary-500 tracking-wide" data-reveal>
            Built for management consultants, IT advisors, strategy firms, and digital agencies adding AI services to their practice
          </p>
        </div>
      </section>

      {/* ───────────────── 3. PROBLEM ───────────────── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-intro" data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">The Problem</span>
            </div>
            <h2 className="section-headline max-w-3xl mx-auto mb-6">
              Discovery calls that go nowhere
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6" data-reveal data-reveal-delay="200">
            <p className="section-description text-center">
              You hop on a call. They say they want AI. Thirty minutes later, you still don&apos;t know what they need, what they&apos;ve tried, or whether they can even afford you.
            </p>
            <p className="section-description text-center font-semibold text-brand-slate">
              No data. No framework. Just vibes.
            </p>
            <p className="section-description text-center">
              That call cost you an hour of prep, an hour of talking, and zero pipeline progress. Multiply that by every &ldquo;exploratory conversation&rdquo; on your calendar this month.
            </p>
            <p className="section-description text-center">
              Whether you&apos;re a solo consultant or running a 20-person agency, the problem is the same: you&apos;re walking into conversations blind and coming out sounding like a vendor.
            </p>
            <p className="section-description text-center font-semibold text-brand-primary-600">
              You need a way to diagnose before you prescribe.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────────── 4. SOLUTION ───────────────── */}
      <section className="py-20 sm:py-28 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-intro" data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">How ReadyCheck Works</span>
            </div>
            <h2 className="section-headline max-w-3xl mx-auto mb-4">
              From cold prospect to qualified lead in one link
            </h2>
            <p className="section-description max-w-2xl mx-auto">
              Three stages. One branded experience. Zero vendor vibes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="premium-card" data-reveal data-reveal-delay="0">
              <div className="w-14 h-14 rounded-2xl bg-brand-primary-50 flex items-center justify-center mb-6">
                <Share2 className="w-7 h-7 text-brand-primary-600" />
              </div>
              <h3 className="card-headline mb-3">Share & Capture</h3>
              <p className="card-text">
                Send your branded diagnostic link. Prospects fill it out on their own time. You capture their name, email, and company before they see a single question.
              </p>
            </div>

            {/* Card 2 */}
            <div className="premium-card" data-reveal data-reveal-delay="150">
              <div className="w-14 h-14 rounded-2xl bg-brand-primary-50 flex items-center justify-center mb-6">
                <BarChart3 className="w-7 h-7 text-brand-primary-600" />
              </div>
              <h3 className="card-headline mb-3">Score & Analyze</h3>
              <p className="card-text">
                ReadyCheck scores their responses across strategy, technology, people, and implementation. You get a multi-dimensional readiness profile, not a single number.
              </p>
            </div>

            {/* Card 3 */}
            <div className="premium-card" data-reveal data-reveal-delay="300">
              <div className="w-14 h-14 rounded-2xl bg-brand-primary-50 flex items-center justify-center mb-6">
                <FileText className="w-7 h-7 text-brand-primary-600" />
              </div>
              <h3 className="card-headline mb-3">Report & Convert</h3>
              <p className="card-text">
                A branded PDF report lands in their inbox. They see their gaps. You walk into the conversation with data, credibility, and a clear next step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── 5. WHO IT'S FOR ───────────────── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-intro" data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">Who It&apos;s For</span>
            </div>
            <h2 className="section-headline max-w-3xl mx-auto mb-4">
              Built for advisors, not vendors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Consultants */}
            <div className="premium-card" data-reveal="left">
              <div className="w-14 h-14 rounded-2xl bg-brand-primary-50 flex items-center justify-center mb-6">
                <UserCheck className="w-7 h-7 text-brand-primary-600" />
              </div>
              <h3 className="card-headline mb-4">Consultants</h3>
              <p className="card-text mb-6">
                Solo practitioners and boutique firms who lead with advisory, not implementation. You need credibility tools that position you as the expert before the first call.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary-500 mt-0.5 shrink-0" />
                  <span className="card-text">Solo and boutique consulting practices</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary-500 mt-0.5 shrink-0" />
                  <span className="card-text">Advisory-first, implementation-second approach</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary-500 mt-0.5 shrink-0" />
                  <span className="card-text">Need credibility tools that earn trust fast</span>
                </li>
              </ul>
            </div>

            {/* Agencies */}
            <div className="premium-card" data-reveal="right">
              <div className="w-14 h-14 rounded-2xl bg-brand-accent-50 flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-brand-accent-600" />
              </div>
              <h3 className="card-headline mb-4">Agencies</h3>
              <p className="card-text mb-6">
                Digital, marketing, and AI agencies that need to qualify multiple prospects simultaneously. You want white-label branding, CRM integration, and scale.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent-500 mt-0.5 shrink-0" />
                  <span className="card-text">Digital, marketing, and AI-focused agencies</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent-500 mt-0.5 shrink-0" />
                  <span className="card-text">White-label branding with CRM webhook integration</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent-500 mt-0.5 shrink-0" />
                  <span className="card-text">Run multiple assessments for different clients at once</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── 6. PROSPECT EXPERIENCE ───────────────── */}
      <section className="py-20 sm:py-28 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-intro" data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">Prospect Experience</span>
            </div>
            <h2 className="section-headline max-w-3xl mx-auto mb-4">
              10 minutes. No login. No friction.
            </h2>
            <p className="section-description max-w-2xl mx-auto">
              Your prospects complete a professional, branded diagnostic on their own time. No account creation, no app downloads. Just a clean link that looks like it came from your firm.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="premium-card" data-reveal>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                <div>
                  <p className="text-3xl font-bold text-brand-primary-600 mb-2">10 min</p>
                  <p className="card-text">Average completion time</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-brand-primary-600 mb-2">0</p>
                  <p className="card-text">Logins or downloads required</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-brand-primary-600 mb-2">100%</p>
                  <p className="card-text">Your branding, your domain</p>
                </div>
              </div>
            </div>
          </div>

          {/* Audity upsell */}
          <p className="text-center text-sm text-brand-secondary-400 mt-16" data-reveal data-reveal-delay="200">
            ReadyCheck scores readiness. <a href="https://auditynow.com" target="_blank" rel="noopener noreferrer" className="text-brand-primary-600 hover:text-brand-primary-700 font-medium">Audity</a> runs the full transformation audit.
          </p>
        </div>
      </section>

      {/* ───────────────── 7. LEAD MAGNET CTA ───────────────── */}
      <section className="py-20 sm:py-28 bg-brand-accent-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center" data-reveal>
            <div className="inline-flex items-center gap-2 mb-6">
              <Download className="w-5 h-5 text-brand-accent-600" />
              <span className="text-sm font-bold text-brand-accent-700 uppercase tracking-wider">Free Resource</span>
            </div>

            <h2 className="section-headline max-w-3xl mx-auto mb-4">
              The AI Readiness Question Bank
            </h2>
            <p className="section-description max-w-2xl mx-auto mb-4">
              47 proven questions that start the AI conversation. Organized by category. Battle-tested across hundreds of diagnostics.
            </p>
            <p className="text-brand-secondary-500 text-base mb-10">
              Stop guessing what to ask. Start diagnosing.
            </p>

            {/* GHL Form Placeholder */}
            <div className="max-w-md mx-auto bg-white rounded-2xl border border-brand-accent-200 shadow-lg p-8" data-reveal data-reveal-delay="200">
              {/* GHL FORM EMBED */}
              <div className="space-y-4">
                <div className="h-12 rounded-lg bg-gray-100 border border-gray-200 flex items-center px-4">
                  <span className="text-sm text-gray-400">Your name</span>
                </div>
                <div className="h-12 rounded-lg bg-gray-100 border border-gray-200 flex items-center px-4">
                  <span className="text-sm text-gray-400">Your email</span>
                </div>
                <button className="w-full h-12 rounded-lg bg-brand-accent-500 hover:bg-brand-accent-600 text-white font-semibold text-base transition-colors">
                  Send Me the Question Bank
                </button>
                <p className="text-xs text-gray-400 text-center">No spam. Unsubscribe anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── 8. TRANSFORMATION ───────────────── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-intro" data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">The Shift</span>
            </div>
            <h2 className="section-headline max-w-3xl mx-auto mb-4">
              Before and after ReadyCheck
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Before */}
            <div className="premium-card border-red-100" data-reveal="left">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="card-headline text-red-600">Before</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-300 mt-0.5 shrink-0" />
                  <span className="card-text">Cold discovery calls with no context</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-300 mt-0.5 shrink-0" />
                  <span className="card-text">No data on prospect readiness or gaps</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-300 mt-0.5 shrink-0" />
                  <span className="card-text">Sound like every other vendor pitching AI</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-300 mt-0.5 shrink-0" />
                  <span className="card-text">Manual qualification eats hours every week</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-300 mt-0.5 shrink-0" />
                  <span className="card-text">Prospects ghost after the intro call</span>
                </li>
              </ul>
            </div>

            {/* After */}
            <div className="premium-card border-brand-primary-100" data-reveal="right">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-brand-primary-50 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary-500" />
                </div>
                <h3 className="card-headline text-brand-primary-600">After</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary-400 mt-0.5 shrink-0" />
                  <span className="card-text">Warm conversations backed by scored data</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary-400 mt-0.5 shrink-0" />
                  <span className="card-text">Multi-dimensional readiness profile for every lead</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary-400 mt-0.5 shrink-0" />
                  <span className="card-text">Positioned as the advisor who diagnoses first</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary-400 mt-0.5 shrink-0" />
                  <span className="card-text">Automated lead capture and scoring 24/7</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary-400 mt-0.5 shrink-0" />
                  <span className="card-text">Prospects arrive ready to talk next steps</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── 9. TESTIMONIALS ───────────────── */}
      <section className="py-20 sm:py-28 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-intro" data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">What People Are Saying</span>
            </div>
            <h2 className="section-headline max-w-3xl mx-auto mb-4">
              Real consultants. Real results.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="premium-card" data-reveal data-reveal-delay="0">
              <Quote className="w-8 h-8 text-brand-primary-200 mb-4" />
              <p className="card-text mb-6">
                &ldquo;I used to spend 30 minutes on every discovery call just trying to understand where the prospect was at. Now they fill out the assessment before we talk. The first call is already about solutions.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-primary-100 flex items-center justify-center">
                  <span className="text-sm font-bold text-brand-primary-700">MK</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-slate">Michael K.</p>
                  <p className="text-xs text-brand-secondary-400">Management Consultant</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="premium-card" data-reveal data-reveal-delay="150">
              <Quote className="w-8 h-8 text-brand-primary-200 mb-4" />
              <p className="card-text mb-6">
                &ldquo;White-label was the dealbreaker for us. Our clients see our brand, our domain, our report. They have no idea it is powered by ReadyCheck. That is exactly what we wanted.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-accent-100 flex items-center justify-center">
                  <span className="text-sm font-bold text-brand-accent-700">SR</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-slate">Sarah R.</p>
                  <p className="text-xs text-brand-secondary-400">Agency Director, Digital Strategy</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="premium-card" data-reveal data-reveal-delay="300">
              <Quote className="w-8 h-8 text-brand-primary-200 mb-4" />
              <p className="card-text mb-6">
                &ldquo;The readiness report changed how prospects see me. I am not pitching AI anymore. I am diagnosing their gaps and recommending a path forward. The close rate speaks for itself.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-primary-100 flex items-center justify-center">
                  <span className="text-sm font-bold text-brand-primary-700">DT</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-slate">David T.</p>
                  <p className="text-xs text-brand-secondary-400">IT Strategy Consultant</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── 10. PRICING ───────────────── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-intro" data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">Pricing</span>
            </div>
            <h2 className="section-headline max-w-3xl mx-auto mb-4">
              Start free. Scale when you are ready.
            </h2>
            <p className="section-description max-w-2xl mx-auto">
              No credit card required. No feature gates on day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`premium-card relative flex flex-col ${
                  tier.isPopular
                    ? "ring-2 ring-brand-primary-500 shadow-lg shadow-brand-primary-500/10"
                    : ""
                }`}
                data-reveal
                data-reveal-delay={tier.id === "free" ? "0" : tier.id === "starter" ? "150" : "300"}
              >
                {tier.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold text-white bg-brand-primary-500">
                      <Sparkles className="w-3 h-3" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="card-headline mb-1">{tier.name}</h3>
                  <p className="text-sm text-brand-secondary-400">{tier.persona}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-brand-slate">
                      {tier.price === 0 ? "Free" : `$${tier.price}`}
                    </span>
                    {tier.price > 0 && (
                      <span className="text-sm text-brand-secondary-400">/month</span>
                    )}
                  </div>
                  {tier.annualPrice && (
                    <p className="text-xs text-brand-primary-600 mt-1">
                      ${tier.annualPrice}/mo billed annually
                    </p>
                  )}
                </div>

                <p className="card-text mb-6">{tier.description}</p>

                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.slice(0, 4).map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-primary-500 mt-0.5 shrink-0" />
                      <span className="text-sm text-brand-secondary-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <CTAButton
                  href={CTA_CONFIG.signUpUrl}
                  variant={tier.isPopular ? "primary" : "outline"}
                  className="w-full justify-center"
                >
                  {tier.cta}
                </CTAButton>
              </div>
            ))}
          </div>

          <div className="text-center mt-10" data-reveal>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-primary-600 hover:text-brand-primary-700 transition-colors"
            >
              See full plan comparison
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────────── 11. FAQ ───────────────── */}
      <section className="py-20 sm:py-28 bg-gray-50/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-intro" data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">FAQ</span>
            </div>
            <h2 className="section-headline max-w-3xl mx-auto mb-4">
              Common questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full" data-reveal>
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-gray-200"
              >
                <AccordionTrigger className="text-left text-base font-semibold text-brand-slate hover:no-underline py-5">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-brand-secondary-500 leading-relaxed pb-5">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ───────────────── 12. FINAL CTA ───────────────── */}
      <section className="premium-final-cta-section py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Decorative dots */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-64 h-64 bg-brand-primary-500/5 rounded-full blur-3xl -z-10" />

          <div data-reveal>
            <h2 className="section-headline max-w-3xl mx-auto mb-6">
              Start qualifying AI conversations in 10 minutes.
            </h2>
            <p className="section-description max-w-xl mx-auto mb-10">
              Create your free diagnostic. Share one link. Start every call with scored data instead of guesswork.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={CTA_CONFIG.signUpUrl} className="premium-final-cta-button">
                <span className="premium-cta-text">{CTA_CONFIG.primaryText}</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <p className="text-sm text-brand-secondary-400 mt-6">
              Free forever. No credit card required.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
