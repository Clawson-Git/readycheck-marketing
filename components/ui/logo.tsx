import Link from "next/link"
import { CheckCircle } from "lucide-react"

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { icon: 20, text: "text-lg" },
    md: { icon: 24, text: "text-xl" },
    lg: { icon: 32, text: "text-2xl" },
  }
  const s = sizes[size]

  return (
    <Link href="/" className="flex items-center gap-2 group">
      <CheckCircle
        size={s.icon}
        className="text-brand-primary-500 group-hover:text-brand-primary-600 transition-colors"
        strokeWidth={2.5}
      />
      <span className={`${s.text} font-bold text-gray-900`}>
        Ready<span className="text-brand-primary-500">Check</span>
      </span>
    </Link>
  )
}
