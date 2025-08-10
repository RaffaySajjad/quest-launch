'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Zap, Trophy, Target, Palette, Rocket, Users, BarChart3 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionHeader } from '@/components/ui/section-header'
import { AppContainer } from '@/components/ui/app-container'
import { Separator } from '@/components/ui/separator'

const changelogEntries = [
  {
    version: '1.0.0',
    date: 'January 10, 2025',
    badge: 'Major Release',
    icon: Rocket,
    title: 'Fun Marketing Platform Launch! 🎉',
    description: 'Transform your marketing into an engaging game that your team will love.',
    highlights: [
      {
        icon: Target,
        title: 'Campaign Quest Board',
        description: 'Turn campaigns into epic quests with XP points and achievements.',
      },
      {
        icon: Zap,
        title: 'Interactive Widgets',
        description: 'Create gamified widgets for challenges, referrals, and rewards.',
      },
      {
        icon: BarChart3,
        title: 'Analytics Dashboard',
        description: 'Track engagement metrics and prove ROI with beautiful visualizations.',
      },
      {
        icon: Palette,
        title: 'Full Customization',
        description: 'Match your brand with themes, colors, and density settings.',
      },
    ],
    improvements: [
      'Dark mode by default with smooth theme switching',
      'Mobile-responsive design across all pages',
      'Keyboard navigation and accessibility (AA compliant)',
      'Real-time preview for widget customization',
      'Drag-and-drop quest management',
      'Confetti celebrations for completed quests',
    ],
  },
  {
    version: '0.9.0',
    date: 'December 15, 2024',
    badge: 'Beta',
    icon: Users,
    title: 'Team Collaboration Features',
    description: 'Work together, compete together, win together.',
    highlights: [
      {
        icon: Trophy,
        title: 'Team Leaderboard',
        description: 'See who\'s crushing it with weekly XP rankings and crown badges.',
      },
      {
        icon: Users,
        title: 'Referral System',
        description: 'Configure tiers, rewards, and fraud protection for viral growth.',
      },
    ],
    improvements: [
      'Added team member avatars throughout the app',
      'Quest assignment and reassignment capabilities',
      'Activity timeline for recent completions',
      'Collaborative playbook templates',
    ],
  },
  {
    version: '0.8.0',
    date: 'November 20, 2024',
    badge: 'Alpha',
    icon: Sparkles,
    title: 'Content Studio & AI Assist',
    description: 'Generate compelling copy with AI-powered suggestions.',
    highlights: [
      {
        icon: Sparkles,
        title: 'AI Copy Generation',
        description: 'Create emails, social posts, and changelogs with smart assistance.',
      },
    ],
    improvements: [
      'Rich text editor with formatting options',
      'Copy tone adjustment (professional, casual, exciting)',
      'Character count and reading time estimates',
      'One-click copy to clipboard',
    ],
  },
]

export default function ChangelogPage() {
  return (
    <AppContainer>
      <div className="space-y-6">
        <SectionHeader
          title="Changelog"
          description="See what's new in Fun Marketing"
        />

        <div className="space-y-8">
          {changelogEntries.map((entry, index) => {
            const Icon = entry.icon
            return (
              <motion.div
                key={entry.version}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">{entry.title}</CardTitle>
                          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                            <span>Version {entry.version}</span>
                            <span>•</span>
                            <span>{entry.date}</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant={entry.badge === 'Major Release' ? 'default' : 'secondary'}>
                        {entry.badge}
                      </Badge>
                    </div>
                    <CardDescription className="mt-3">
                      {entry.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    {entry.highlights && (
                      <div className="space-y-3">
                        <h4 className="text-sm font-semibold">Highlights</h4>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {entry.highlights.map((highlight, i) => {
                            const HighlightIcon = highlight.icon
                            return (
                              <div
                                key={i}
                                className="flex gap-3 rounded-lg border bg-muted/30 p-3"
                              >
                                <HighlightIcon className="h-5 w-5 shrink-0 text-primary" />
                                <div className="space-y-1">
                                  <p className="text-sm font-medium">{highlight.title}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {highlight.description}
                                  </p>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {entry.improvements && (
                      <>
                        <Separator />
                        <div className="space-y-3">
                          <h4 className="text-sm font-semibold">Improvements</h4>
                          <ul className="space-y-2">
                            {entry.improvements.map((improvement, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm">
                                <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                <span className="text-muted-foreground">{improvement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Subscribe CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardHeader className="text-center">
              <CardTitle>Stay Updated</CardTitle>
              <CardDescription>
                Get notified about new features and improvements
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground">
                Visit our GitHub repository to star the project and watch for updates.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AppContainer>
  )
}