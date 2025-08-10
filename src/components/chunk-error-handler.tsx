'use client'

import { useEffect } from 'react'

export function ChunkErrorHandler() {
  useEffect(() => {
    // Handle chunk loading errors globally
    const handleError = (event: ErrorEvent) => {
      const error = event.error ?? event.message
      
      // Check if it's a chunk loading error
      if (
        error &&
        (error.toString().includes('Loading chunk') ||
         error.toString().includes('ChunkLoadError') ||
         event.filename?.includes('/_next/static/chunks/'))
      ) {
        console.warn('Chunk loading error detected, reloading page...', error)
        
        // Small delay to avoid infinite reload loops
        setTimeout(() => {
          window.location.reload()
        }, 100)
      }
    }

    // Handle unhandled promise rejections (common with dynamic imports)
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const error = event.reason
      
      if (
        error &&
        (error.toString().includes('Loading chunk') ||
         error.toString().includes('ChunkLoadError') ||
         error.message?.includes('Loading chunk'))
      ) {
        console.warn('Chunk loading promise rejection detected, reloading page...', error)
        event.preventDefault() // Prevent the error from being logged
        
        setTimeout(() => {
          window.location.reload()
        }, 100)
      }
    }

    // Add event listeners
    window.addEventListener('error', handleError)
    window.addEventListener('unhandledrejection', handleUnhandledRejection)

    // Cleanup
    return () => {
      window.removeEventListener('error', handleError)
      window.removeEventListener('unhandledrejection', handleUnhandledRejection)
    }
  }, [])

  return null // This component doesn't render anything
}