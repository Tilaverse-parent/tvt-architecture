import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TimeVault Token (TVT) — Project Blueprint',
  description:
    'Explore the TVT reference design for portable proof of skill, work validation, token economics and service settlement.',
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
      'A web-based exploration of TVT product architecture, token design, work validation and mathematical scenarios.',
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
