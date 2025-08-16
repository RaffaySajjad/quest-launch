'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Info, X, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function DemoBanner() {
  const [isVisible, setIsVisible] = React.useState(true)
  const [isMinimized, setIsMinimized] = React.useState(false)

  React.useEffect(() => {
    const hidden = localStorage.getItem('questlaunch-demo-banner-hidden')
    if (hidden === 'true') {
      setIsVisible(false)
    }
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    localStorage.setItem('questlaunch-demo-banner-hidden', 'true')
  }

  const handleGenerateEmbed = () => {
    window.location.href = '/widgets'
  }

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        key="demo-banner"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 border-b bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg',
          isMinimized ? 'py-1' : 'py-3'
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <Info className="h-4 w-4" />
              </div>
              <AnimatePresence mode="wait">
                {!isMinimized && (
                  <motion.div
                    key={isMinimized ? 'min' : 'full'}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex flex-col gap-1"
                  >
                    <p className="text-sm font-semibold">UI-Only Prototype</p>
                    <p className="text-xs text-white/90">
                      Explore the interface and generate embed codes. No backend required!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="flex items-center gap-2">
              {!isMinimized && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleGenerateEmbed}
                  className="gap-1 bg-white text-purple-600 hover:bg-white/90"
                >
                  Generate Embed
                  <ExternalLink className="h-3 w-3" />
                </Button>
              )}
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20"
                aria-label={isMinimized ? 'Expand banner' : 'Minimize banner'}
              >
                {isMinimized ? '▼' : '▲'}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleDismiss}
                className="text-white hover:bg-white/20"
                aria-label="Dismiss banner"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Spacer to prevent content jump */}
      <div key={`demo-banner-spacer-${isMinimized ? 'min' : 'full'}`} className={cn('h-14', isMinimized ? 'h-10' : 'h-20')} />
    </AnimatePresence>
  )
}