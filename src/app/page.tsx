'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AppContainer } from '@/components/ui/app-container'
import { SectionHeader } from '@/components/ui/section-header'
import { MetricCard } from '@/components/ui/metric-card'
import { ThemeToggle } from '@/components/theme-toggle'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="gradient-aurora fixed inset-0 -z-10" />
      <ThemeToggle />
      <AppContainer className="relative px-4 py-12 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center text-center"
        >
          <Badge variant="secondary" className="mb-4">
            <Sparkles className="mr-1 h-3 w-3" />
            Marketing Gamification Platform
          </Badge>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Fun Marketing
          </h1>

          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            Transform your marketing campaigns into engaging quests. Boost team
            productivity and customer engagement with gamification.
          </p>

          <div className="mt-6 flex gap-3">
            <Button
              size="lg"
              className="border border-primary/20 bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              View Demo
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-16 grid gap-3 md:grid-cols-3"
        >
          <MetricCard
            title="Active Campaigns"
            value="12"
            change={{ value: 15, label: 'vs last month' }}
          />
          <MetricCard
            title="Engagement Rate"
            value="84%"
            change={{ value: 8, label: 'increase' }}
          />
          <MetricCard
            title="Team Productivity"
            value="92%"
            change={{ value: 23, label: 'improvement' }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-16"
        >
          <SectionHeader
            title="Design System Preview"
            description="Premium visual components with micro-interactions"
          />

          <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <Card className="p-4 transition-all hover:-translate-y-1 hover:shadow-medium">
              <h3 className="font-semibold">Dense Layouts</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Optimized spacing for maximum content density without
                sacrificing readability
              </p>
            </Card>

            <Card className="p-4 transition-all hover:-translate-y-1 hover:shadow-medium">
              <h3 className="font-semibold">Smooth Animations</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Framer Motion powered interactions that feel natural and
                responsive
              </p>
            </Card>

            <Card className="p-4 transition-all hover:-translate-y-1 hover:shadow-medium">
              <h3 className="font-semibold">Dark-First Design</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Beautiful dark mode by default with seamless light mode support
              </p>
            </Card>
          </div>
        </motion.div>
      </AppContainer>
    </main>
  )
}
