'use client'

import * as React from 'react'
import { SectionHeader } from '@/components/ui/section-header'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { motion, AnimatePresence } from 'framer-motion'
import { staggerContainer, staggerItem } from '@/lib/motion'
import {
  Search,
  Clock,
  Target,
  Sparkles,
  BookOpen,
  Play,
  FileText,
  Puzzle,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'

// Mock playbook data
const mockPlaybooks = [
  {
    id: 1,
    title: 'Product Launch Blitz',
    description:
      'High-impact campaign for new product releases with viral mechanics',
    coverImage: '/playbook-launch.jpg',
    difficulty: 'intermediate' as const,
    estimatedTime: '2-3 weeks',
    questCount: 12,
    copyBlockCount: 8,
    widgetCount: 4,
    previewContent: {
      quests: [
        {
          title: 'Early Access Challenge',
          xp: 500,
          description: 'Drive signups before launch',
        },
        {
          title: 'Launch Day Marathon',
          xp: 1000,
          description: '24-hour engagement sprint',
        },
        {
          title: 'Feature Hunt Quest',
          xp: 750,
          description: 'Gamified feature discovery',
        },
        {
          title: 'Social Amplifier',
          xp: 600,
          description: 'Viral sharing mechanics',
        },
      ],
      copyBlocks: [
        'Launch announcement email sequence',
        'Social media countdown posts',
        'Press release template',
        'Community update messaging',
      ],
      widgets: [
        'Countdown Timer Widget',
        'Early Access Form',
        'Social Share Cards',
        'Progress Tracker',
      ],
    },
  },
  {
    id: 2,
    title: 'Community Activation Sprint',
    description:
      'Build engaged communities with daily challenges and team quests',
    coverImage: '/playbook-community.jpg',
    difficulty: 'beginner' as const,
    estimatedTime: '1 week',
    questCount: 8,
    copyBlockCount: 6,
    widgetCount: 3,
    previewContent: {
      quests: [
        {
          title: 'Welcome Wagon',
          xp: 300,
          description: 'Onboard new members smoothly',
        },
        {
          title: 'Daily Check-in',
          xp: 200,
          description: 'Build consistent habits',
        },
        {
          title: 'Collaboration Quest',
          xp: 500,
          description: 'Foster team connections',
        },
      ],
      copyBlocks: [
        'Welcome email series',
        'Community guidelines',
        'Weekly newsletter template',
        'Member spotlight format',
      ],
      widgets: [
        'Member Directory',
        'Daily Challenge Widget',
        'Community Leaderboard',
      ],
    },
  },
  {
    id: 3,
    title: 'Referral Growth Engine',
    description:
      'Viral referral system with multi-tier rewards and social proof',
    coverImage: '/playbook-referral.jpg',
    difficulty: 'advanced' as const,
    estimatedTime: '3-4 weeks',
    questCount: 15,
    copyBlockCount: 10,
    widgetCount: 6,
    previewContent: {
      quests: [
        {
          title: 'First Referral',
          xp: 500,
          description: 'Activate referral behavior',
        },
        {
          title: 'Squad Goals',
          xp: 1500,
          description: 'Team-based referral challenges',
        },
        {
          title: 'Influence Tier',
          xp: 2000,
          description: 'Unlock ambassador status',
        },
      ],
      copyBlocks: [
        'Referral program announcement',
        'Invite email templates',
        'Social sharing copy',
        'Reward notification messages',
      ],
      widgets: [
        'Referral Dashboard',
        'Invite Flow Widget',
        'Reward Calculator',
        'Social Proof Ticker',
      ],
    },
  },
  {
    id: 4,
    title: 'Feature Adoption Playbook',
    description: 'Drive adoption of new features through gamified tutorials',
    coverImage: '/playbook-adoption.jpg',
    difficulty: 'intermediate' as const,
    estimatedTime: '2 weeks',
    questCount: 10,
    copyBlockCount: 7,
    widgetCount: 4,
    previewContent: {
      quests: [
        {
          title: 'Feature Explorer',
          xp: 400,
          description: 'Discover all new capabilities',
        },
        {
          title: 'Power User Badge',
          xp: 800,
          description: 'Master advanced features',
        },
        {
          title: 'Feedback Champion',
          xp: 500,
          description: 'Share improvement ideas',
        },
      ],
      copyBlocks: [
        'Feature announcement in-app',
        'Tutorial email sequence',
        'Video script templates',
        'Help documentation',
      ],
      widgets: [
        'Interactive Tutorial',
        'Feature Checklist',
        'Progress Tracker',
        'Feedback Widget',
      ],
    },
  },
  {
    id: 5,
    title: 'Seasonal Campaign Kit',
    description:
      'Holiday and event-based campaigns with time-limited challenges',
    coverImage: '/playbook-seasonal.jpg',
    difficulty: 'beginner' as const,
    estimatedTime: '1-2 weeks',
    questCount: 6,
    copyBlockCount: 5,
    widgetCount: 3,
    previewContent: {
      quests: [
        {
          title: 'Holiday Countdown',
          xp: 300,
          description: 'Daily seasonal challenges',
        },
        {
          title: 'Gift Exchange',
          xp: 500,
          description: 'Social gifting mechanics',
        },
        {
          title: 'Year Review Quest',
          xp: 400,
          description: 'Reflection and sharing',
        },
      ],
      copyBlocks: [
        'Holiday email campaigns',
        'Seasonal social posts',
        'Event landing pages',
        'Thank you messages',
      ],
      widgets: ['Advent Calendar', 'Gift Wheel', 'Event Countdown'],
    },
  },
  {
    id: 6,
    title: 'B2B Activation Framework',
    description: 'Enterprise-focused campaigns for team adoption and expansion',
    coverImage: '/playbook-b2b.jpg',
    difficulty: 'advanced' as const,
    estimatedTime: '4 weeks',
    questCount: 14,
    copyBlockCount: 12,
    widgetCount: 5,
    previewContent: {
      quests: [
        {
          title: 'Team Onboarding',
          xp: 1000,
          description: 'Get entire teams activated',
        },
        {
          title: 'ROI Challenger',
          xp: 1500,
          description: 'Prove value metrics',
        },
        {
          title: 'Champions Program',
          xp: 2000,
          description: 'Build internal advocates',
        },
      ],
      copyBlocks: [
        'Executive pitch deck',
        'Team invitation emails',
        'Success metrics reports',
        'Case study templates',
      ],
      widgets: [
        'Team Dashboard',
        'ROI Calculator',
        'Usage Analytics',
        'Admin Portal',
      ],
    },
  },
]

const difficultyConfig = {
  beginner: {
    label: 'Beginner',
    className: 'text-green-600 bg-green-50 border-green-200',
  },
  intermediate: {
    label: 'Intermediate',
    className: 'text-yellow-600 bg-yellow-50 border-yellow-200',
  },
  advanced: {
    label: 'Advanced',
    className: 'text-red-600 bg-red-50 border-red-200',
  },
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function PlaybooksPage() {
  const [searchQuery, setSearchQuery] = React.useState('')
  const [selectedPlaybook, setSelectedPlaybook] = React.useState<
    (typeof mockPlaybooks)[0] | null
  >(null)
  const [previewOpen, setPreviewOpen] = React.useState(false)
  const [hoveredCard, setHoveredCard] = React.useState<number | null>(null)
  const router = useRouter()

  const filteredPlaybooks = mockPlaybooks.filter(
    (playbook) =>
      playbook.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      playbook.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handlePlaybookClick = (playbook: (typeof mockPlaybooks)[0]) => {
    setSelectedPlaybook(playbook)
    setPreviewOpen(true)
  }

  const handleUsePlaybook = () => {
    if (selectedPlaybook) {
      router.push(`/campaigns/new?playbook=${selectedPlaybook.id}`)
    }
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={staggerItem}>
        <h1 className="mb-2 text-3xl font-bold">Playbooks</h1>
        <SectionHeader
          title="Playbooks Library"
          description="Curated templates that auto-generate quests & content ideas"
          action={
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search playbooks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          }
        />
      </motion.div>

      {/* Playbook Grid */}
      <motion.div
        variants={container}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredPlaybooks.map((playbook) => (
          <motion.div
            key={playbook.id}
            variants={staggerItem}
            whileHover={{ y: -4 }}
            onHoverStart={() => setHoveredCard(playbook.id)}
            onHoverEnd={() => setHoveredCard(null)}
          >
            <Card
              className="group cursor-pointer overflow-hidden transition-all duration-200 hover:shadow-lg"
              onClick={() => handlePlaybookClick(playbook)}
            >
              {/* Cover */}
              <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen className="h-12 w-12 text-primary/30" />
                </div>

                {/* Quick peek on hover */}
                <AnimatePresence>
                  {hoveredCard === playbook.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute inset-0 flex items-center justify-center bg-background/95 p-4 backdrop-blur-sm"
                    >
                      <div className="space-y-2 text-center">
                        <Play className="mx-auto h-8 w-8 text-primary" />
                        <p className="text-sm font-medium">Quick Preview</p>
                        <p className="text-xs text-muted-foreground">
                          Click to see details
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Difficulty Badge */}
                <Badge
                  variant="outline"
                  className={cn(
                    'absolute right-3 top-3',
                    difficultyConfig[playbook.difficulty].className
                  )}
                >
                  {difficultyConfig[playbook.difficulty].label}
                </Badge>
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{playbook.title}</CardTitle>
                <CardDescription className="line-clamp-2 text-sm">
                  {playbook.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Target className="h-3.5 w-3.5" />
                    <span>{playbook.questCount} quests</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FileText className="h-3.5 w-3.5" />
                    <span>{playbook.copyBlockCount} copy</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Puzzle className="h-3.5 w-3.5" />
                    <span>{playbook.widgetCount} widgets</span>
                  </div>
                </div>

                {/* Time estimate */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{playbook.estimatedTime}</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Preview Drawer */}
      <Sheet open={previewOpen} onOpenChange={setPreviewOpen}>
        <SheetContent className="w-full sm:max-w-2xl">
          {selectedPlaybook && (
            <>
              <SheetHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1.5">
                    <SheetTitle className="text-2xl">
                      {selectedPlaybook.title}
                    </SheetTitle>
                    <SheetDescription className="text-base">
                      {selectedPlaybook.description}
                    </SheetDescription>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      'ml-4',
                      difficultyConfig[selectedPlaybook.difficulty].className
                    )}
                  >
                    {difficultyConfig[selectedPlaybook.difficulty].label}
                  </Badge>
                </div>
              </SheetHeader>

              <ScrollArea className="mt-6 h-[calc(100vh-200px)]">
                <div className="space-y-6 pr-4">
                  {/* Included Quests */}
                  <div>
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                      <Target className="h-4 w-4" />
                      Included Quests ({selectedPlaybook.questCount})
                    </h3>
                    <div className="space-y-2">
                      {selectedPlaybook.previewContent.quests.map(
                        (quest, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-start gap-3 rounded-lg border bg-card p-3"
                          >
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-sm font-medium">
                                {quest.title}
                              </h4>
                              <p className="mt-0.5 text-xs text-muted-foreground">
                                {quest.description}
                              </p>
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              {quest.xp} XP
                            </Badge>
                          </motion.div>
                        )
                      )}
                      {selectedPlaybook.questCount >
                        selectedPlaybook.previewContent.quests.length && (
                        <p className="py-2 text-center text-sm text-muted-foreground">
                          +{' '}
                          {selectedPlaybook.questCount -
                            selectedPlaybook.previewContent.quests.length}{' '}
                          more quests
                        </p>
                      )}
                    </div>
                  </div>

                  <Separator />

                  {/* Copy Blocks */}
                  <div>
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                      <FileText className="h-4 w-4" />
                      Copy Blocks ({selectedPlaybook.copyBlockCount})
                    </h3>
                    <div className="space-y-2">
                      {selectedPlaybook.previewContent.copyBlocks.map(
                        (block, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-center gap-2 rounded-lg border bg-muted/50 p-2"
                          >
                            <Sparkles className="h-3.5 w-3.5 text-muted-foreground" />
                            <span className="text-sm">{block}</span>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>

                  <Separator />

                  {/* Widgets */}
                  <div>
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                      <Puzzle className="h-4 w-4" />
                      Widgets Used ({selectedPlaybook.widgetCount})
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedPlaybook.previewContent.widgets.map(
                        (widget, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="rounded-lg border bg-card p-3 text-center"
                          >
                            <Puzzle className="mx-auto mb-1 h-6 w-6 text-primary/60" />
                            <p className="text-xs font-medium">{widget}</p>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>

                  <Separator />

                  {/* Time Estimate */}
                  <div className="flex items-center justify-between rounded-lg bg-muted/50 p-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">
                        Estimated Time
                      </span>
                    </div>
                    <span className="text-sm">
                      {selectedPlaybook.estimatedTime}
                    </span>
                  </div>
                </div>
              </ScrollArea>

              {/* Action Button */}
              <div className="mt-6">
                <Button
                  onClick={handleUsePlaybook}
                  className="w-full"
                  size="lg"
                >
                  Use This Playbook
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </motion.div>
  )
}
