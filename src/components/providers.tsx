'use client'

import * as React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { DensityProvider } from '@/lib/density-context'
import { LiveAnnouncer } from '@/components/live-announcer'

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <DensityProvider>
        <LiveAnnouncer>
          {children}
        </LiveAnnouncer>
      </DensityProvider>
    </NextThemesProvider>
  )
}
