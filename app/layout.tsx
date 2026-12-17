import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TimeVault Token (TVT) — Architecture Note',
  description:
    'A design-stage architecture for portable proof of skill, work validation and service settlement—grounded in the TVT whitepaper and token design documents.',
  applicationName: 'TimeVault Token Architecture',
  authors: [{ name: 'Tilaverse Inc.' }],
  keywords: ['TimeVault Token', 'TVT', 'Skills Passport', 'Work Validation', 'Token Architecture'],
  icons: {
    icon: '/tvt-logo.webp',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'TimeVault Token (TVT) — Architecture Note',
    description:
      'Portable proof, work validation and settlement: a design-stage system proposal for the global skills economy.',
    type: 'website',
    siteName: 'TimeVault Token',
  },
  twitter: {
    card: 'summary',
    title: 'TimeVault Token — Architecture Note',
    description: 'A design-stage architecture for portable proof and work settlement.',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#071019',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
