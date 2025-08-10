'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, X, Sparkles, Zap, Trophy, Target, Palette } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

const tourSteps = [
  {
    id: 'welcome',
    title: 'Welcome to Fun Marketing! 🎉',
    description: 'Transform your marketing into an engaging game. Let\'s take a quick tour to get you started.',
    icon: Sparkles,
    target: null,
  },
  {
    id: 'campaigns',
    title: 'Campaign Quest Board',
    description: 'Turn your marketing campaigns into epic quests. Assign XP points, track progress, and watch your team level up!',
    icon: Target,
    target: 'campaigns',
  },
  {
    id: 'widgets',
    title: 'Interactive Widgets',
    description: 'Create gamified widgets that engage your users. Challenges, referrals, and rewards - all customizable to your brand.',
    icon: Zap,
    target: 'widgets',
  },
  {
    id: 'analytics',
    title: 'Measure Your Impact',
    description: 'See how gamification boosts engagement. Track metrics, compare performance, and prove ROI with beautiful charts.',
    icon: Trophy,
    target: 'analytics',
  },
  {
    id: 'customize',
    title: 'Make It Yours',
    description: 'Customize everything from themes to density. Your brand, your rules, your game.',
    icon: Palette,
    target: 'settings',
  },
]

interface OnboardingTourProps {
  onComplete?: () => void
}

export function OnboardingTour({ onComplete }: OnboardingTourProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [currentStep, setCurrentStep] = React.useState(0)
  const [hasSeenTour, setHasSeenTour] = React.useState(false)

  React.useEffect(() => {
    // Check if user has seen the tour
    const seen = localStorage.getItem('funmarketing-tour-seen')
    if (!seen) {
      // Delay tour start for better UX
      const timer = setTimeout(() => {
        setIsOpen(true)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      setHasSeenTour(true)
    }
  }, [])

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1)
      
      // Highlight the target element
      const step = tourSteps[currentStep + 1]
      if (step.target) {
        const element = document.querySelector(`[data-tour-target="${step.target}"]`)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' })
          element.classList.add('tour-highlight')
          setTimeout(() => {
            element.classList.remove('tour-highlight')
          }, 2000)
        }
      }
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    localStorage.setItem('funmarketing-tour-seen', 'true')
    setIsOpen(false)
    setHasSeenTour(true)
    onComplete?.()
  }

  const handleSkip = () => {
    localStorage.setItem('funmarketing-tour-seen', 'true')
    setIsOpen(false)
    setHasSeenTour(true)
  }

  const step = tourSteps[currentStep]
  const Icon = step.icon

  if (hasSeenTour) {
    return null
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <DialogTitle className="text-xl">{step.title}</DialogTitle>
                  <div className="mt-1 flex gap-1">
                    {tourSteps.map((_, index) => (
                      <div
                        key={index}
                        className={cn(
                          'h-1.5 w-8 rounded-full transition-colors',
                          index === currentStep
                            ? 'bg-primary'
                            : index < currentStep
                            ? 'bg-primary/50'
                            : 'bg-muted'
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </DialogHeader>
            <DialogDescription className="mt-4 text-base">
              {step.description}
            </DialogDescription>
            <DialogFooter className="mt-6 flex items-center justify-between sm:justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSkip}
                className="text-muted-foreground"
              >
                Skip tour
              </Button>
              <div className="flex gap-2">
                {currentStep > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePrevious}
                  >
                    Previous
                  </Button>
                )}
                {currentStep < tourSteps.length - 1 ? (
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
                    Get Started
                    <Sparkles className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  )
}

// Tour restart button for settings or help menu
export function TourRestartButton() {
  const handleRestart = () => {
    localStorage.removeItem('funmarketing-tour-seen')
    window.location.reload()
  }

  return (
    <Button variant="outline" size="sm" onClick={handleRestart}>
      <Sparkles className="mr-2 h-4 w-4" />
      Restart Tour
    </Button>
  )
}