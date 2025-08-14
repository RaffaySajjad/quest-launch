'use client'

import * as React from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, X, Sparkles, Zap, Trophy, Target, Palette } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'

interface TourStep {
  id: string
  title: string
  description: string
  icon: React.ElementType
  path: string
  target: string
  placement?: 'top' | 'bottom' | 'left' | 'right'
  highlightArea?: {
    top?: number
    left?: number
    width?: number
    height?: number
  }
}

const tourSteps: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to QuestLaunch! 🎉',
    description: 'Let\'s explore how to transform your marketing into an engaging game. Click Next to begin your tour.',
    icon: Sparkles,
    path: '/dashboard',
    target: '[data-tour="dashboard-welcome"]',
    placement: 'bottom',
  },
  {
    id: 'campaigns',
    title: 'Campaign Quest Board',
    description: 'This is where you turn campaigns into epic quests. Create campaigns, add quests with XP points, and watch your team level up!',
    icon: Target,
    path: '/campaigns',
    target: '[data-tour-target="campaigns"]',
    placement: 'right',
  },
  {
    id: 'widgets',
    title: 'Interactive Widgets',
    description: 'Create gamified widgets for your website. Add challenges, referrals, and rewards - all customizable to match your brand.',
    icon: Zap,
    path: '/widgets',
    target: '[data-tour-target="widgets"]',
    placement: 'right',
  },
  {
    id: 'analytics',
    title: 'Measure Your Impact',
    description: 'See how gamification boosts engagement. Track metrics, compare performance, and prove ROI with beautiful charts.',
    icon: Trophy,
    path: '/analytics',
    target: '[data-tour-target="analytics"]',
    placement: 'right',
  },
  {
    id: 'settings',
    title: 'Make It Yours',
    description: 'Customize everything from themes to density. Your brand, your rules, your game. Try changing the theme or density!',
    icon: Palette,
    path: '/settings',
    target: '[data-tour-target="settings"]',
    placement: 'right',
  },
]

interface InteractiveTourProps {
  onComplete?: () => void
}

export function InteractiveTour({ onComplete }: InteractiveTourProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isActive, setIsActive] = React.useState(false)
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0)
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false)
  const [targetElement, setTargetElement] = React.useState<HTMLElement | null>(null)
  const [hasSeenTour, setHasSeenTour] = React.useState(false)

  const currentStep = tourSteps[currentStepIndex]

  // Define handleSkip early so it can be used in useEffect
  const handleSkip = React.useCallback(() => {
    if (targetElement) {
      targetElement.classList.remove('tour-highlight-interactive')
    }

    localStorage.setItem('questlaunch-interactive-tour-seen', 'true')
    setIsActive(false)
    setIsPopoverOpen(false)
    setHasSeenTour(true)
  }, [targetElement])

  React.useEffect(() => {
    // Check if user has seen the tour
    const seen = localStorage.getItem('questlaunch-interactive-tour-seen')
    if (!seen) {
      // Start tour after a short delay
      const timer = setTimeout(() => {
        setIsActive(true)
        router.push(tourSteps[0].path)
      }, 1500)
      return () => clearTimeout(timer)
    } else {
      setHasSeenTour(true)
    }
  }, [router])

  React.useEffect(() => {
    if (!isActive) return

    // When path changes, check if we're on the right page for current step
    if (pathname === currentStep.path) {
      // Wait for page to render, then find and highlight target
      const timer = setTimeout(() => {
        const target = document.querySelector(currentStep.target) as HTMLElement
        if (target) {
          setTargetElement(target)
          setIsPopoverOpen(true)
          
          // Scroll to element
          target.scrollIntoView({ behavior: 'smooth', block: 'center' })
          
          // Add highlight class
          target.classList.add('tour-highlight-interactive')
        } else {
          // If target not found and it's the welcome step, skip to next step
          if (currentStep.id === 'welcome') {
            console.warn(`Tour target not found: ${currentStep.target}`)
            // Move to the next step automatically
            if (currentStepIndex < tourSteps.length - 1) {
              setCurrentStepIndex(currentStepIndex + 1)
              const nextStep = tourSteps[currentStepIndex + 1]
              if (pathname !== nextStep.path) {
                router.push(nextStep.path)
              }
            } else {
              // No more steps, end the tour
              handleSkip()
            }
          } else {
            console.error(`Tour target not found: ${currentStep.target}`)
            // For other steps, end the tour if element not found
            handleSkip()
          }
        }
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [pathname, currentStep, isActive, currentStepIndex, router])

  const handleNext = () => {
    // Remove highlight from current element
    if (targetElement) {
      targetElement.classList.remove('tour-highlight-interactive')
    }
    
    setIsPopoverOpen(false)
    
    if (currentStepIndex < tourSteps.length - 1) {
      const nextIndex = currentStepIndex + 1
      setCurrentStepIndex(nextIndex)
      
      // Navigate to next step's page
      const nextStep = tourSteps[nextIndex]
      if (pathname !== nextStep.path) {
        router.push(nextStep.path)
      }
    } else {
      handleComplete()
    }
  }

  const handlePrevious = () => {
    if (targetElement) {
      targetElement.classList.remove('tour-highlight-interactive')
    }
    
    setIsPopoverOpen(false)
    
    if (currentStepIndex > 0) {
      const prevIndex = currentStepIndex - 1
      setCurrentStepIndex(prevIndex)
      
      // Navigate to previous step's page
      const prevStep = tourSteps[prevIndex]
      if (pathname !== prevStep.path) {
        router.push(prevStep.path)
      }
    }
  }



  const handleComplete = () => {
    if (targetElement) {
      targetElement.classList.remove('tour-highlight-interactive')
    }
    
    localStorage.setItem('questlaunch-interactive-tour-seen', 'true')
    setIsActive(false)
    setIsPopoverOpen(false)
    setHasSeenTour(true)
    onComplete?.()
  }

  if (hasSeenTour || !isActive) {
    return null
  }

  const Icon = currentStep.icon

  return (
    <>
      {/* Overlay - only show when we have a target element */}
      <AnimatePresence>
        {isActive && targetElement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9998] bg-black/50 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Tour Popover */}
      {targetElement && isPopoverOpen && (
        <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
          <PopoverTrigger asChild>
            <div className="fixed" style={{
              top: targetElement.getBoundingClientRect().top + window.scrollY,
              left: targetElement.getBoundingClientRect().left + window.scrollX,
              width: targetElement.offsetWidth,
              height: targetElement.offsetHeight,
              zIndex: 9999,
              pointerEvents: 'none',
            }} />
          </PopoverTrigger>
          <PopoverContent 
            side={currentStep.placement || 'bottom'} 
            className="w-[400px] z-[10000] pointer-events-auto"
            sideOffset={10}
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold">{currentStep.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {currentStep.description}
                  </p>
                </div>
              </div>

              {/* Progress indicators */}
              <div className="flex gap-1">
                {tourSteps.map((_, index) => (
                  <div
                    key={index}
                    className={cn(
                      'h-1 flex-1 rounded-full transition-colors',
                      index === currentStepIndex
                        ? 'bg-primary'
                        : index < currentStepIndex
                        ? 'bg-primary/50'
                        : 'bg-muted'
                    )}
                  />
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSkip}
                  className="text-muted-foreground"
                >
                  Skip tour
                </Button>
                <div className="flex gap-2">
                  {currentStepIndex > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePrevious}
                    >
                      Previous
                    </Button>
                  )}
                  {currentStepIndex < tourSteps.length - 1 ? (
                    <Button
                      size="sm"
                      onClick={handleNext}
                      className="gap-1"
                    >
                      Next
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      onClick={handleComplete}
                      className="gap-1"
                    >
                      Complete Tour
                      <Sparkles className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      )}
    </>
  )
}

// Tour restart button for settings or help menu
export function InteractiveTourRestartButton() {
  const handleRestart = () => {
    localStorage.removeItem('questlaunch-interactive-tour-seen')
    window.location.href = '/dashboard'
  }

  return (
    <Button variant="outline" size="sm" onClick={handleRestart}>
      <Sparkles className="mr-2 h-4 w-4" />
      Start Interactive Tour
    </Button>
  )
}