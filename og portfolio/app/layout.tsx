import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { QueryProvider } from "@/components/query-provider"
import dynamic from "next/dynamic"
import "./globals.css"

const SmoothScroll = dynamic(
  () => import("@/components/smooth-scroll").then((m) => m.SmoothScroll),
  { ssr: false }
)

export const metadata: Metadata = {
  title: "Anurag Pandey",
  description:
    "CS student building thoughtful code that matters. Passionate about clean algorithms, machine learning patterns, and blockchain's promise to change how we connect.",
  openGraph: {
    title: "Anurag Pandey",
    description: "CS student building thoughtful software with algorithms, machine learning, and blockchain.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anurag Pandey",
    description: "CS student building thoughtful software with algorithms, machine learning, and blockchain.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange={false}>
          <QueryProvider>
            <SmoothScroll />
            <Suspense fallback={null}>{children}</Suspense>
          </QueryProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
