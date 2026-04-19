import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ZIELO — zieleń bez trosk | Opieka nad ogrodami Warszawa',
  description: 'Kompleksowa opieka nad ogrodami i terenami zielonymi w Warszawie i do 50 km. Pracujemy szybko, dokładnie i z dbałością o detale. Koszenie, trawniki, nawadnianie, ogrodzenia.',
  keywords: 'ogród warszawa, utrzymanie terenów zielonych, pielęgnacja ogrodu, koszenie trawy, systemy nawadniania warszawa',
  openGraph: {
    title: 'ZIELO — zieleń bez trosk',
    description: 'Kompleksowa opieka nad ogrodami i terenami zielonymi w Warszawie i do 50 km.',
    url: 'https://zielo.com.pl',
    siteName: 'ZIELO',
    locale: 'pl_PL',
    type: 'website',
    images: [{
      url: 'https://zielo.com.pl/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'ZIELO — zieleń bez trosk',
    }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://zielo.com.pl' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
      </head>
      <body>{children}</body>
    </html>
  )
}
