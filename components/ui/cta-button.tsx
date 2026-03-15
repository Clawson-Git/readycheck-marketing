import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface CTAButtonProps {
  href: string
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline"
  size?: "default" | "lg"
  className?: string
  external?: boolean
}

export function CTAButton({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
  external = false,
}: CTAButtonProps) {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 group"

  const variants = {
    primary: "bg-gradient-to-r from-brand-primary-600 to-brand-primary-500 text-white hover:from-brand-primary-700 hover:to-brand-primary-600 shadow-lg shadow-brand-primary-500/25 hover:shadow-xl hover:shadow-brand-primary-500/30 hover:-translate-y-0.5",
    secondary: "bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-sm hover:shadow",
    outline: "bg-transparent text-brand-primary-600 border-2 border-brand-primary-500 hover:bg-brand-primary-50",
  }

  const sizes = {
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  }

  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {}

  return (
    <Link
      href={href}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...linkProps}
    >
      {children}
      {variant === "primary" && (
        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
      )}
    </Link>
  )
}
