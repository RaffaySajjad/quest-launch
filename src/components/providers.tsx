'use client'

import * as React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { DensityProvider } from '@/lib/density-context'

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <DensityProvider>{children}</DensityProvider>
    </NextThemesProvider>
  )
}
