import { generatePageMetadata } from "@/lib/seo"
import { CTA_CONFIG } from "@/lib/constants"
import { CTAButton } from "@/components/ui/cta-button"
import {
  BarChart3,
  Brain,
  FileText,
  Globe,
  Layout,
  LineChart,
  Mail,
  Palette,
  PenTool,
  Settings,
  Share2,
  Sliders,
  Target,
  Users,
  Webhook,
  Zap,
} from "lucide-react"

export const metadata = generatePageMetadata({
  title: "Features",
  description:
    "AI readiness scoring, branded PDF reports, lead capture, CRM webhooks, white-label domains, and more. Everything you need to qualify AI conversations.",
  path: "/features",
})

/* ─── Feature category data ─── */
interface Feature {
  icon: React.ElementType
  title: string
  description: string
  isPro?: boolean
}

interface FeatureCategory {
  badge: string
  headline: string
  subtext: string
  features: Feature[]
}

const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    badge: "Assessment Engine",
    headline: "Score AI readiness in 10 minutes",
    subtext:
      "A structured framework that evaluates prospects across strategy, technology, people, and implementation. Not a survey. A diagnostic.",
    features: [
      {
        icon: Brain,
        title: "AI Readiness Scoring",
        description:
          "Responses are analyzed against a proven AI readiness framework and scored across four categories. Your prospects get clarity. You get qualified conversations.",
      },
      {
        icon: Sliders,
        title: "Industry-Specific Categories",
        description:
          "Templates calibrated for different industries so scoring reflects real-world readiness, not generic benchmarks. Healthcare, financial services, manufacturing, and more.",
      },
      {
        icon: FileText,
        title: "Question Templates",
        description:
          "Pre-built question sets designed by practitioners who have run hundreds of AI assessments. Deploy a credible assessment in minutes, not weeks.",
      },
      {
        icon: PenTool,
        title: "Custom Questions",
        description:
          "Write your own questions to match your methodology and your clients. Full control over the assessment experience, from wording to scoring weights.",
        isPro: true,
      },
    ],
  },
  {
    badge: "Reports & Branding",
    headline: "Deliverables your prospects will share with their team",
    subtext:
      "Every completed assessment generates a professional report. Branded with your identity, formatted for executive review.",
    features: [
      {
        icon: BarChart3,
        title: "PDF Report Generation",
        description:
          "One-click PDF export with category scores, visual charts, and prioritized recommendations. A deliverable that positions you as the expert before the first call.",
      },
      {
        icon: LineChart,
        title: "Visual Score Charts",
        description:
          "Radar charts and progress bars that make readiness data instantly understandable. Executives love visuals. Your reports will have them.",
      },
      {
        icon: Globe,
        title: "White-Label Domain",
        description:
          "Serve your assessment from your own domain. assessment.yourfirm.com. Zero ReadyCheck branding visible to your prospects.",
        isPro: true,
      },
      {
        icon: Palette,
        title: "Custom Logo Upload",
        description:
          "Your logo on the assessment page, on the PDF report, and in email notifications. Consistent branding across every touchpoint.",
      },
    ],
  },
  {
    badge: "Lead Capture & Pipeline",
    headline: "Turn every assessment into a pipeline opportunity",
    subtext:
      "Prospects give you their contact info before seeing results. Every completed assessment is a warm lead with context you can act on.",
    features: [
      {
        icon: Mail,
        title: "Email Gate Before Results",
        description:
          "Prospects enter their name, email, and company before they see their score. You get a qualified lead with context. They get a reason to talk to you.",
      },
      {
        icon: Webhook,
        title: "CRM Webhook Integration",
        description:
          "Lead data, including name, email, company, readiness score, and category breakdown, fires to your CRM the moment an assessment is completed. HubSpot, Salesforce, GoHighLevel, and any webhook-compatible system.",
        isPro: true,
      },
      {
        icon: Target,
        title: "Lead Scoring",
        description:
          "Not all leads are equal. ReadyCheck scores each prospect based on their responses so you know who to call first and who needs nurturing.",
      },
      {
        icon: Share2,
        title: "Shareable Assessment Link",
        description:
          "One link. Share it in emails, LinkedIn posts, proposals, and on your website. Every click is a potential lead entering your pipeline.",
      },
    ],
  },
  {
    badge: "Platform & Integration",
    headline: "Built for consultants who run a real practice",
    subtext:
      "Dashboard analytics, response tracking, and team collaboration. Designed for people who run a business, not a side project.",
    features: [
      {
        icon: Layout,
        title: "Dashboard Analytics",
        description:
          "See how many assessments are started, completed, and converted. Track trends over time. Know which campaigns are driving qualified prospects.",
      },
      {
        icon: Zap,
        title: "Response Tracking",
        description:
          "View individual responses, filter by date or score range, and export data. Every piece of prospect intelligence in one place.",
      },
      {
        icon: Settings,
        title: "Multi-Assessment Management",
        description:
          "Run separate assessments for different client types, industries, or campaigns. Each one has its own link, branding, and analytics.",
        isPro: true,
      },
      {
        icon: Users,
        title: "Team Access",
        description:
          "Invite team members to view leads, manage assessments, and generate reports. Built for agencies where more than one person touches the pipeline.",
        isPro: true,
      },
    ],
  },
]

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon

  return (
    <div className="premium-card group relative">
      {feature.isPro && (
        <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider text-brand-accent-600 bg-brand-accent-50 px-2.5 py-1 rounded-full border border-brand-accent-200">
          Pro
        </span>
      )}
      <div className="w-12 h-12 rounded-2xl bg-brand-primary-50 flex items-center justify-center mb-5 group-hover:bg-brand-primary-100 transition-colors">
        <Icon className="w-6 h-6 text-brand-primary-600" />
      </div>
      <h3 className="card-headline text-lg mb-2">{feature.title}</h3>
      <p className="card-text text-sm leading-relaxed">{feature.description}</p>
    </div>
  )
}

export default function FeaturesPage() {
  return (
    <div className="bg-white">
      {/* ─── Hero ─── */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="section-badge mb-6 inline-flex" data-reveal>
            <span className="section-badge-text">Features</span>
          </div>
          <h1 className="hero-headline mb-6" data-reveal data-reveal-delay="100">
            Everything you need to qualify AI conversations
          </h1>
          <p className="hero-subheadline max-w-2xl mx-auto" data-reveal data-reveal-delay="200">
            A 10-minute diagnostic that scores prospects, captures leads, and generates branded reports you would put your name on.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10" data-reveal data-reveal-delay="300">
            <CTAButton href={CTA_CONFIG.signUpUrl} size="lg">
              {CTA_CONFIG.primaryText}
            </CTAButton>
            <CTAButton href={CTA_CONFIG.demoUrl} variant="secondary" size="lg">
              {CTA_CONFIG.secondaryText}
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ─── Feature Categories ─── */}
      {FEATURE_CATEGORIES.map((category, catIndex) => (
        <section
          key={category.badge}
          className={catIndex % 2 === 1 ? "py-20 px-4 sm:px-6 lg:px-8 bg-gray-50" : "py-20 px-4 sm:px-6 lg:px-8"}
        >
          <div className="max-w-6xl mx-auto">
            {/* Category intro */}
            <div className="section-intro" data-reveal>
              <div className="section-badge mb-6 inline-flex">
                <span className="section-badge-text">{category.badge}</span>
              </div>
              <h2 className="section-headline mb-4">{category.headline}</h2>
              <p className="section-description max-w-2xl mx-auto">{category.subtext}</p>
            </div>

            {/* Feature cards grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {category.features.map((feature, featureIndex) => (
                <div
                  key={feature.title}
                  data-reveal
                  data-reveal-delay={String(100 + featureIndex * 100)}
                >
                  <FeatureCard feature={feature} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ─── Audity Upsell ─── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm text-brand-secondary-400">
            Need more than readiness scoring?{" "}
            <a href="https://auditynow.com" target="_blank" rel="noopener noreferrer" className="text-brand-primary-600 hover:text-brand-primary-700 font-medium">
              Audity
            </a>{" "}
            runs the full AI transformation audit, from diagnostics through final deliverable.
          </p>
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="premium-final-cta-section py-24 px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-headline mb-4">Stop losing deals because you walked in unprepared</h2>
          <p className="section-description max-w-xl mx-auto mb-10">
            Create your first AI readiness diagnostic in minutes. Free plan, no credit card, no commitment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href={CTA_CONFIG.signUpUrl} size="lg">
              {CTA_CONFIG.primaryText}
            </CTAButton>
            <CTAButton href="/pricing" variant="secondary" size="lg">
              View Pricing
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  )
}
