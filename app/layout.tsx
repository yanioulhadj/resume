import type { Metadata } from 'next'
import './globals.css'
import Script from 'next/script'
import { DEFAULT_LANGUAGE, languageInitScript } from '@/i18n/language'
import { LanguageProvider } from '@/i18n/LanguageProvider'

export const metadata: Metadata = {
  title: 'Resume - Yani OULHADJ',
  description: 'CV de Yani OULHADJ - Développeur Web et Mobile',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning : le script ci-dessous peut modifier `lang` avant l'hydratation.
    <html lang={DEFAULT_LANGUAGE} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageInitScript }} />
        <link rel="icon" type="image/x-icon" href="/assets/img/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css?family=Saira+Extra+Condensed:500,700&display=swap"
          rel="stylesheet"
          type="text/css"
        />
        <link
          href="https://fonts.googleapis.com/css?family=Muli:400,400i,800,800i&display=swap"
          rel="stylesheet"
          type="text/css"
        />
      </head>
      <body id="page-top">
        <LanguageProvider>{children}</LanguageProvider>
        <Script
          src="https://use.fontawesome.com/releases/v5.13.0/js/all.js"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.5.1/jquery.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.0/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}

