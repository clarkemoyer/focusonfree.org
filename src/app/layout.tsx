import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://focusonfree.org'),
  title: {
    default: 'Focus on Free | Coming Soon',
    template: '%s | Focus on Free',
  },
  description: 'A future nonprofit-aligned resource hub is being prepared.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://focusonfree.org/',
    siteName: 'Focus on Free',
    title: 'Focus on Free | Coming Soon',
    description: 'A future nonprofit-aligned resource hub is being prepared.',
  },
  twitter: {
    card: 'summary',
    title: 'Focus on Free | Coming Soon',
    description: 'A future nonprofit-aligned resource hub is being prepared.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
