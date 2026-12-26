import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Lana Build Group | Ideas in Motion',
  description: 'Stories, science and learning for curious minds. Discover Joshua Builds, Solve It and Stemfun.',
  metadataBase: new URL('https://www.lana.build'),
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Lana Build Group | Ideas in Motion',
    description: 'A universe of ideas, in motion.',
    url: 'https://www.lana.build',
    siteName: 'Lana Build Group',
    images: ['/images/lana-logo.webp'],
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#081126',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
