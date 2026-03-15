"use client"

import { useEffect } from "react"
import { initScrollReveal } from "@/lib/scroll-reveal"

export function ScrollRevealClient() {
  useEffect(() => {
    const cleanup = initScrollReveal()
    return cleanup
  }, [])

  return null
}
