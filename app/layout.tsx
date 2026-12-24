import type { Metadata } from "next"
import { SITE, inter } from "@/config"
import { Providers } from "@/providers"
import "@/styles/globals.css"
import { Toaster } from "sonner"

export const metadata: Metadata = {
  metadataBase: new URL(SITE.seo.url),
  title: SITE.info.name,
  description: SITE.info.description,
  keywords: [...SITE.seo.keywords],
  robots: "index, follow",
  alternates: { canonical: SITE.seo.url },
  twitter: { site: SITE.seo.twitter, creator: SITE.seo.twitter },
  openGraph: {
    title: SITE.info.name,
    description: SITE.info.description,
    url: SITE.seo.url,
    type: "website",
    siteName: SITE.info.name,
    images: [
      {
        url: SITE.seo.image,
        width: 1200,
        height: 630,
        alt: SITE.info.name
      }
    ],
    countryName: SITE.seo.country,
    locale: SITE.seo.locale,
    emails: [SITE.contact.email],
    phoneNumbers: [SITE.contact.phone]
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang={SITE.seo.lang}
      suppressHydrationWarning
    >
      <body
        className={`${inter.className} selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black`}
      >
        <Providers
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </Providers>
        <Toaster richColors />
      </body>
    </html>
  )
}
