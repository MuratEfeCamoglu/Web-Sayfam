import type { Metadata, Viewport } from 'next'
import { Inter_Tight, Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import './globals.css'

// Display: tight, modern grotesk for big headlines
const display = Inter_Tight({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
})

// Accent: italic serif for single emphasized words
const serif = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-serif',
  weight: '400',
  style: ['normal', 'italic'],
})

// Body: the most readable screen sans
const body = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-body',
})

// Utility: numbers, labels, measurements
const mono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-mono',
})

// SEO Metadata
export const metadata: Metadata = {
  title: 'Murat Efe Çamoğlu | Mobil & Backend Geliştirici · Flutter, .NET, Python',
  description:
    'Murat Efe Çamoğlu – Balıkesir Üniversitesi Bilgisayar Mühendisliği son sınıf öğrencisi. Flutter ile mobil uygulamalar, .NET ve FastAPI ile backend, Python ile veri ve yapay zekâ projeleri.',
  keywords: [
    'Murat Efe Çamoğlu',
    'yazılım geliştirici',
    'Flutter',
    'Dart',
    '.NET',
    'FastAPI',
    'mobil uygulama',
    'Balıkesir Üniversitesi',
    'bilgisayar mühendisliği',
    'portfolio',
  ],
  authors: [{ name: 'Murat Efe Çamoğlu' }],
  creator: 'Murat Efe Çamoğlu',
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    title: 'Murat Efe Çamoğlu | Mobil & Backend Geliştirici · Flutter, .NET, Python',
    description:
      'Flutter, .NET ve Python ile geliştirilmiş; testleri, ölçümleri ve ekran görüntüleriyle tamamlanmış projeler.',
    siteName: 'Murat Efe Çamoğlu Portfolio',
  },
  robots: {
    index: true,
    follow: true,
  },
}

// Separate viewport export (required by Next.js 14+)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f2f0eb',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" data-tone="paper" suppressHydrationWarning className={`${display.variable} ${serif.variable} ${body.variable} ${mono.variable}`}>
      <body className="grain min-h-screen">{children}</body>
    </html>
  )
}
