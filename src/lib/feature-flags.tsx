'use client'

import * as React from 'react'

export type FeatureFlags = {
  enableMocks: boolean
}

const FeatureFlagsContext = React.createContext<FeatureFlags | undefined>(
  undefined
)

export function FeatureFlagsProvider({
  flags,
  children,
}: Readonly<{ flags: FeatureFlags; children: React.ReactNode }>) {
  const value = React.useMemo(() => flags, [flags.enableMocks])
  return (
    <FeatureFlagsContext.Provider value={value}>
      {children}
    </FeatureFlagsContext.Provider>
  )
}

export function useFeatureFlags(): FeatureFlags {
  const ctx = React.useContext(FeatureFlagsContext)
  if (!ctx) {
    throw new Error('useFeatureFlags must be used within a FeatureFlagsProvider')
  }
  return ctx
}


