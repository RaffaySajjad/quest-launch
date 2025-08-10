'use client'

import * as React from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Density = 'compact' | 'comfortable' | 'spacious'

interface DensityStore {
  density: Density
  setDensity: (density: Density) => void
}

export const useDensityStore = create<DensityStore>()(
  persist(
    (set) => ({
      density: 'comfortable',
      setDensity: (density) => set({ density }),
    }),
    {
      name: 'fun-marketing-density',
    }
  )
)

// Density context for React components
const DensityContext = React.createContext<{
  density: Density
  setDensity: (density: Density) => void
} | null>(null)

export function DensityProvider({ children }: { children: React.ReactNode }) {
  const { density, setDensity } = useDensityStore()

  React.useEffect(() => {
    // Apply density classes to document root
    const root = document.documentElement
    root.classList.remove(
      'density-compact',
      'density-comfortable',
      'density-spacious'
    )
    root.classList.add(`density-${density}`)
  }, [density])

  return (
    <DensityContext.Provider value={{ density, setDensity }}>
      {children}
    </DensityContext.Provider>
  )
}

export function useDensity() {
  const context = React.useContext(DensityContext)
  if (!context) {
    throw new Error('useDensity must be used within a DensityProvider')
  }
  return context
}

// Utility function to get density-aware classes
export function getDensityClasses(density: Density) {
  switch (density) {
    case 'compact':
      return {
        gap: 'gap-1',
        padding: 'p-2',
        text: 'text-sm',
        height: 'h-8',
        spacing: 'space-y-1',
      }
    case 'comfortable':
      return {
        gap: 'gap-3',
        padding: 'p-4',
        text: 'text-base',
        height: 'h-10',
        spacing: 'space-y-3',
      }
    case 'spacious':
      return {
        gap: 'gap-6',
        padding: 'p-6',
        text: 'text-lg',
        height: 'h-12',
        spacing: 'space-y-6',
      }
    default:
      return {
        gap: 'gap-3',
        padding: 'p-4',
        text: 'text-base',
        height: 'h-10',
        spacing: 'space-y-3',
      }
  }
}
