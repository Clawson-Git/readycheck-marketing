import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/ui/header"
import { Footer } from "@/components/ui/footer"
import { ScrollRevealClient } from "@/components/scroll-reveal-client"
import { PostHogProvider } from "@/components/posthog-provider"
import { generatePageMetadata, generateStructuredData } from "@/lib/seo"
import Script from "next/script"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  ...generatePageMetadata({ title: "Home" }),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = generateStructuredData()

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <Script
          id="structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
        >
          {JSON.stringify(structuredData)}
        </Script>
      </head>
      <body className="font-sans antialiased text-gray-900 bg-white">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <ScrollRevealClient />
        <PostHogProvider />
      </body>
    </html>
  )
}
