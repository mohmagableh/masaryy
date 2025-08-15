import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { NextIntlClientProvider } from "next-intl"
import { getLocale, getMessages } from "next-intl/server"
import { SessionProvider } from "@/components/providers/session-provider"
import { Navbar } from "@/components/layout/navbar"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Masary - Career Guidance Platform",
  description: "Discover your ideal career path with personalized assessments and guidance for Arab youth.",
  keywords: "career guidance, career assessment, job search, professional development, Arab youth",
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const messages = await getMessages()

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <SessionProvider>
            <div className="min-h-screen bg-gray-50">
              <Navbar />
              <main>
                {children}
              </main>
            </div>
          </SessionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}

