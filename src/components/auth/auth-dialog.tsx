'use client'

import * as React from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { LoginForm } from './login-form'
import { SignupForm } from './signup-form'

interface AuthDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultMode?: 'login' | 'signup'
  onSuccess?: () => void
}

export function AuthDialog({ 
  open, 
  onOpenChange, 
  defaultMode = 'login',
  onSuccess 
}: AuthDialogProps) {
  const [mode, setMode] = React.useState<'login' | 'signup'>(defaultMode)

  React.useEffect(() => {
    setMode(defaultMode)
  }, [defaultMode, open])

  const handleSuccess = () => {
    onOpenChange(false)
    onSuccess?.()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md border-0 p-0 bg-transparent shadow-none">
        {mode === 'login' ? (
          <LoginForm
            onToggleMode={() => setMode('signup')}
            onSuccess={handleSuccess}
          />
        ) : (
          <SignupForm
            onToggleMode={() => setMode('login')}
            onSuccess={handleSuccess}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}