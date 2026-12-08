import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/components/providers'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ChromeGate } from '@/components/chrome-gate'

export const metadata: Metadata = {
  title: 'Ahrok LLC | Software, Automation & Business Solutions',
  description:
    'New York-based technology company building practical web and mobile software, workflow automation and business solutions for businesses and education.',
  metadataBase: new URL('https://ahrok.site'),
  openGraph: { title: 'Ahrok LLC | Software, Automation & Business Solutions', description: 'Simplify operations. Build smarter. Move forward.', url: 'https://ahrok.site', siteName: 'Ahrok LLC', type: 'website' },
  twitter: { card: 'summary', title: 'Ahrok LLC | Software & Business Solutions', description: 'Practical technology for real-world work.' },
  keywords: [
    'workflow automation', 'custom software development', 'after-school management software',
    'product studio',
    'construction operations software',
    'inventory management',
    'small business software',
    'local services software',
  ],
}

export const viewport = {
  themeColor: '#0d1117',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      data-color-mode="dark"
      data-light-theme="light"
      data-dark-theme="dark"
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Providers>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '100vh',
            }}
          >
            <ChromeGate>
              <SiteHeader />
            </ChromeGate>
            <div style={{ flex: 1 }}>{children}</div>
            <ChromeGate>
              <SiteFooter />
            </ChromeGate>
          </div>
        </Providers>
      </body>
    </html>
  )
}
