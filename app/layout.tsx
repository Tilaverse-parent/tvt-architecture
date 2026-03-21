import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TVT Architecture — The $10B Human Capital Protocol',
  description:
    'A comprehensive system design for turning TimeVault Token into a $10 billion AI-powered human capital economy — the missing layer in the global blockchain stack.',
  keywords: ['TVT', 'TimeVault Token', 'Human Capital Protocol', 'Blockchain', 'AI', 'Tokenomics', 'Web3'],
  authors: [{ name: 'Tilaverse Inc.' }],
  openGraph: {
    title: 'TVT Architecture — The $10B Blueprint',
    description: 'The complete system architecture for the Human Capital Protocol.',
    type: 'website',
    siteName: 'TVT Architecture',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TVT Architecture — The $10B Blueprint',
    description: 'The complete system architecture for the Human Capital Protocol.',
  },
  robots: { index: true, follow: true },
  themeColor: '#060809',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
