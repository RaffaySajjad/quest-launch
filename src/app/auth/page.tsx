'use client'

import * as React from 'react'
import { useFeatureFlags } from '@/lib/feature-flags'
import { useRouter, useSearchParams } from 'next/navigation'
import { AppContainer } from '@/components/ui/app-container'
import { ThemeToggle } from '@/components/theme-toggle'
import { LoginForm } from '@/components/auth/login-form'
import { SignupForm } from '@/components/auth/signup-form'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AuthPage() {
  const router = useRouter()
  // Wrap useSearchParams usage in a Suspense boundary by splitting it into a child component
  return (
    <React.Suspense fallback={null}>
      <AuthPageInner router={router} />
    </React.Suspense>
  )
}

function AuthPageInner({ router }: { router: ReturnType<typeof useRouter> }) {
  const searchParams = useSearchParams()
  const [mode, setMode] = React.useState<'login' | 'signup'>('login')

  React.useEffect(() => {
    const modeParam = searchParams.get('mode')
    if (modeParam === 'signup') {
      setMode('signup')
    }
  }, [searchParams])

  const handleSuccess = () => {
    router.push('/dashboard')
  }

  const handleBack = () => {
    router.push('/')
  }

  const { enableMocks } = useFeatureFlags()
  return (
    <main className="min-h-screen">
      <div className="gradient-aurora fixed inset-0 -z-10" />
      <ThemeToggle />
      
      <div className="absolute top-6 left-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBack}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
      </div>

      <AppContainer className="relative flex items-center justify-center min-h-screen px-4 py-12">
        <div className="w-full max-w-md space-y-6">
          {/* Demo Info Banner (only when mocks are enabled) */}
          {enableMocks && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-center"
            >
              <p className="text-sm text-muted-foreground">
                🚀 <strong>This is a demo!</strong> Use any email with password{' '}
                <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">
                  demo
                </code>{' '}
                or{' '}
                <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">
                  password
                </code>
              </p>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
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
          </motion.div>
        </div>
      </AppContainer>
    </main>
  )
}