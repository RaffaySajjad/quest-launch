'use client'

import * as React from 'react'

const AnnouncerContext = React.createContext<{
  announce: (message: string, priority?: 'polite' | 'assertive') => void
} | null>(null)

export function LiveAnnouncer({ children }: { children: React.ReactNode }) {
  const [announcement, setAnnouncement] = React.useState('')
  const [priority, setPriority] = React.useState<'polite' | 'assertive'>(
    'polite'
  )

  const announce = React.useCallback(
    (message: string, priority: 'polite' | 'assertive' = 'polite') => {
      setPriority(priority)
      setAnnouncement(message)

      // Clear the announcement after a short delay to allow for repeated announcements
      setTimeout(() => {
        setAnnouncement('')
      }, 100)
    },
    []
  )

  return (
    <AnnouncerContext.Provider value={{ announce }}>
      {children}
      <div
        role="status"
        aria-live={priority}
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </div>
    </AnnouncerContext.Provider>
  )
}

export function useAnnouncer() {
  const context = React.useContext(AnnouncerContext)
  if (!context) {
    throw new Error('useAnnouncer must be used within a LiveAnnouncer')
  }
  return context
}
