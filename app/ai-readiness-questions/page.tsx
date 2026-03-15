import { Brain, Cog, Server, Users, Download, CheckCircle } from "lucide-react"
import { CTAButton } from "@/components/ui/cta-button"
import { CTA_CONFIG } from "@/lib/constants"
import { generatePageMetadata } from "@/lib/seo"

export const metadata = generatePageMetadata({
  title: "47 AI Readiness Questions",
  description:
    "Download the 47 questions top consultants and agencies use to diagnose AI readiness and open $15K+ engagements. No vendor language, just the right diagnostic framework.",
  path: "/ai-readiness-questions",
})

const categories = [
  {
    name: "Strategy",
    icon: Brain,
    color: "bg-brand-primary-50 text-brand-primary-600",
    borderColor: "border-brand-primary-200",
    question:
      "How does your leadership team currently make decisions about technology investments?",
    count: 12,
  },
  {
    name: "Technology",
    icon: Server,
    color: "bg-blue-50 text-blue-600",
    borderColor: "border-blue-200",
    question:
      "How would you describe your current data infrastructure and accessibility?",
    count: 14,
  },
  {
    name: "People",
    icon: Users,
    color: "bg-purple-50 text-purple-600",
    borderColor: "border-purple-200",
    question:
      "How has your team responded to previous technology changes?",
    count: 11,
  },
  {
    name: "Implementation",
    icon: Cog,
    color: "bg-amber-50 text-amber-600",
    borderColor: "border-amber-200",
    question:
      "Which manual processes consume the most employee hours each week?",
    count: 10,
  },
]

export default function AIReadinessQuestionsPage() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-primary-50/40 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div data-reveal>
            <div className="section-badge mb-6 inline-flex">
              <span className="section-badge-text">Free Resource</span>
            </div>
          </div>
          <h1
            className="hero-headline mb-6"
            data-reveal
            data-reveal-delay="100"
          >
            47 Questions That Start the AI Conversation
            <span className="block text-brand-primary-500 mt-2">
              (Without Sounding Like a Vendor)
            </span>
          </h1>
          <p
            className="hero-subheadline max-w-2xl mx-auto"
            data-reveal
            data-reveal-delay="200"
          >
            The exact questions top consultants and agencies use to diagnose AI
            readiness and open $15K+ engagements.
          </p>
        </div>
      </section>

      {/* What's Inside */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-intro" data-reveal>
            <h2 className="section-headline mb-4">
              What&apos;s Inside
            </h2>
            <p className="section-description max-w-2xl mx-auto">
              Four categories. 47 questions. Each one designed to uncover real
              gaps and position you as the expert who can fix them.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {categories.map((cat, i) => {
              const Icon = cat.icon
              return (
                <div
                  key={cat.name}
                  className={`premium-card border-l-4 ${cat.borderColor}`}
                  data-reveal
                  data-reveal-delay={String((i + 1) * 100)}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl ${cat.color} flex items-center justify-center`}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="card-headline text-lg">{cat.name}</h3>
                      <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                        {cat.count} questions
                      </span>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm font-medium text-gray-500 mb-1">
                      Sample question:
                    </p>
                    <p className="text-base text-gray-800 italic leading-relaxed">
                      &ldquo;{cat.question}&rdquo;
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Download Form */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-reveal
            className="relative rounded-2xl border-2 border-brand-accent-300 overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(245,158,11,0.05) 0%, rgba(251,191,36,0.03) 50%, rgba(245,158,11,0.05) 100%)",
            }}
          >
            <div className="p-8 sm:p-10 text-center">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto mb-5">
                <Download size={24} className="text-amber-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Get the full question bank
              </h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Enter your email and we will send you all 47 questions, organized
                by category, ready to use in your next prospect conversation.
              </p>

              {/* GHL Form Placeholder */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
                <p className="text-sm text-gray-400">
                  Enter your email to get the question bank
                </p>
                {/* GHL FORM EMBED */}
              </div>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <CheckCircle size={14} className="text-brand-primary-500" />
                <span>No spam. Unsubscribe anytime.</span>
              </div>
            </div>
          </div>

          {/* Social proof */}
          <div
            className="text-center mt-8"
            data-reveal
            data-reveal-delay="200"
          >
            <p className="text-sm font-medium text-gray-500">
              Built for management consultants, IT advisors, and digital agencies
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Conversion Nudge */}
      <section className="premium-final-cta-section py-20 sm:py-28">
        <div
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          data-reveal
        >
          <h2 className="section-headline mb-4">
            Want to automate these questions?
          </h2>
          <p className="section-description mb-10 max-w-xl mx-auto">
            That is exactly what ReadyCheck does. Turn this question bank into a
            branded, scored diagnostic your prospects complete on their own. You
            get the results and a qualified lead.
          </p>
          <CTAButton href={CTA_CONFIG.signUpUrl} size="lg">
            {CTA_CONFIG.primaryText}
          </CTAButton>
          <p className="text-sm text-brand-secondary-400 mt-8">
            Want the complete audit framework, not just the questions?{" "}
            <a href="https://auditynow.com" target="_blank" rel="noopener noreferrer" className="text-brand-primary-600 hover:text-brand-primary-700 font-medium">
              See Audity
            </a>
          </p>
        </div>
      </section>
    </div>
  )
}
