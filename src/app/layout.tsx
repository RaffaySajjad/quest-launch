import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { ThemeProvider } from '@/components/providers'
import { FeatureFlagsProvider } from '@/lib/feature-flags'
import { AuthProviderEnterprise } from '@/lib/auth-context-enterprise'
import { DemoBanner } from '@/components/demo-banner'
import './globals.css'

export const metadata: Metadata = {
  title: 'QuestLaunch',
  description: 'Transform your marketing into an engaging game',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const showDemo = process.env.NEXT_PUBLIC_ENABLE_MOCKS === 'true'
  const flags = { enableMocks: showDemo }
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className={GeistSans.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <FeatureFlagsProvider flags={flags}>
            <AuthProviderEnterprise>
              {showDemo && <DemoBanner />}
              {children}
            </AuthProviderEnterprise>
          </FeatureFlagsProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
