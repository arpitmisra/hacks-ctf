import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import localFont from 'next/font/local'
import { Suspense } from "react"

const monumentExtended = localFont({
  src: './fonts/PPMonumentExtended-Regular.otf',
  variable: '--font-monument',
})

export const metadata: Metadata = {
  title: "CTF Week",
  description: "Unlocking the Metaverse — CTF Edition",
  generator: "v0.app",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${monumentExtended.variable} antialiased`}>
      <body className="font-monument">
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
