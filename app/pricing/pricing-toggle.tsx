"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { CTAButton } from "@/components/ui/cta-button"
import type { PricingTier } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface PricingToggleProps {
  tiers: PricingTier[]
  ctaUrl: string
}

export function PricingToggle({ tiers, ctaUrl }: PricingToggleProps) {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <div className="max-w-5xl mx-auto">
      {/* Toggle */}
      <div className="flex items-center justify-center gap-4 mb-12" data-reveal data-reveal-delay="300">
        <span
          className={cn(
            "text-sm font-medium transition-colors",
            !isAnnual ? "text-gray-900" : "text-gray-400"
          )}
        >
          Monthly
        </span>
        <button
          onClick={() => setIsAnnual(!isAnnual)}
          className={cn(
            "relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-brand-primary-500 focus:ring-offset-2",
            isAnnual ? "bg-brand-primary-500" : "bg-gray-300"
          )}
          aria-label="Toggle annual billing"
        >
          <span
            className={cn(
              "inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300",
              isAnnual ? "translate-x-6" : "translate-x-1"
            )}
          />
        </button>
        <span
          className={cn(
            "text-sm font-medium transition-colors",
            isAnnual ? "text-gray-900" : "text-gray-400"
          )}
        >
          Annual
        </span>
        {isAnnual && (
          <span className="text-xs font-bold text-brand-primary-600 bg-brand-primary-50 px-2.5 py-1 rounded-full">
            Save ~15%
          </span>
        )}
      </div>

      {/* Tier cards */}
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {tiers.map((tier, i) => {
          const displayPrice = isAnnual && tier.annualPrice ? tier.annualPrice : tier.price

          return (
            <div
              key={tier.id}
              data-reveal
              data-reveal-delay={String(150 + i * 100)}
              className={cn(
                "relative rounded-3xl p-8 transition-all duration-500 flex flex-col",
                tier.isPopular
                  ? "bg-white border-2 border-brand-primary-500 shadow-xl shadow-brand-primary-500/10 scale-[1.02] z-10"
                  : "bg-white border border-gray-200 shadow-sm hover:shadow-md"
              )}
            >
              {/* Popular badge */}
              {tier.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-brand-primary-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-lg shadow-brand-primary-500/30">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier header */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{tier.name}</h3>
                <p className="text-sm text-gray-500">{tier.persona}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-gray-900">
                    ${displayPrice}
                  </span>
                  {!tier.isFree && (
                    <span className="text-sm text-gray-500">/mo</span>
                  )}
                </div>
                {tier.isFree && (
                  <p className="text-sm text-gray-500 mt-1">Free forever</p>
                )}
                {!tier.isFree && isAnnual && tier.annualPrice && (
                  <p className="text-xs text-brand-primary-600 mt-1">
                    Billed annually at ${tier.annualPrice * 12}/yr
                  </p>
                )}
                {!tier.isFree && !isAnnual && (
                  <p className="text-xs text-gray-400 mt-1">{tier.description}</p>
                )}
                {!tier.isFree && isAnnual && !tier.annualPrice && (
                  <p className="text-xs text-gray-400 mt-1">{tier.description}</p>
                )}
                {tier.isFree && (
                  <p className="text-xs text-gray-400 mt-1">{tier.description}</p>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-brand-primary-500 mt-0.5 shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <CTAButton
                href={ctaUrl}
                variant={tier.isPopular ? "primary" : tier.isFree ? "secondary" : "outline"}
                className="w-full justify-center"
              >
                {tier.cta}
              </CTAButton>
            </div>
          )
        })}
      </div>
    </div>
  )
}
